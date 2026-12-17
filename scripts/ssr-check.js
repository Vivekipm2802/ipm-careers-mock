// ============================================================
// scripts/ssr-check.js — real server renders of BOTH result pages
// (loading state + full data state) using Next's bundled babel and
// react-dom/server, with externals mocked. Guards the two crash
// classes these pages have shipped before:
//   · hook-order ("Rendered more hooks than during the previous
//     render") — a hook after an early return explodes here too;
//   · scoring regressions — the rendered HTML must show the OWNER'S
//     CASE numbers under the canonical rule (72/180, not 91/180).
// Run: node scripts/ssr-check.js
// ============================================================

process.env.NODE_ENV = "production";

const fs = require("fs");
const path = require("path");
const Module = require("module");

const root = path.join(__dirname, "..");
const compiled = path.join(root, "node_modules", "next", "dist", "compiled", "babel");
const babel = require(path.join(compiled, "core.js"));
const presetReactRaw = require(path.join(compiled, "preset-react.js"));
const cjsPluginRaw = require(path.join(compiled, "plugin-transform-modules-commonjs.js"));
const presetReact = presetReactRaw.default || presetReactRaw;
const cjsPlugin = cjsPluginRaw.default || cjsPluginRaw;

const React = require(path.join(root, "node_modules", "react"));
const ReactDOMServer = require(path.join(root, "node_modules", "react-dom", "server.js"));

// ── stub factory: any-named component that renders its children ──
function componentProxy(tag) {
  return new Proxy(
    {},
    {
      get: (t, name) => {
        if (name === "__esModule") return true;
        if (name === "default") return (props) => React.createElement(tag || "div", null, props && props.children);
        return (props) => React.createElement(tag || "div", null, props && props.children);
      },
    }
  );
}
const passthrough = (props) => React.createElement("div", null, props && props.children);

// Thenable, endlessly-chainable supabase stub (effects never run in
// SSR, but the import must not explode).
function supaChain() {
  const o = {};
  const h = new Proxy(o, {
    get: (t, name) => {
      if (name === "then") return (resolve) => resolve({ data: [], error: null });
      return () => h;
    },
  });
  return h;
}
const supabaseStub = { from: () => supaChain(), auth: { getSession: async () => ({ data: { session: null } }) }, rpc: () => supaChain() };

// Swappable service-client stub: section 11 replaces this with a
// fixture-backed client so /api/announce recipient resolution can be
// exercised without any real Supabase (createClient below reads it
// lazily on every call).
let dynamicSupabase = supabaseStub;
// Swappable language for section 13: null → the REAL lib/lang.js
// (whose server snapshot is "en", the owner-approved default);
// "hi" → a t() that picks Hinglish, proving components route copy
// through the toggle. The mock below delegates accordingly.
let forcedLang = null;
let realLangMod = null;
function realLang() {
  if (!realLangMod) realLangMod = require(path.join(root, "lib", "lang.js"));
  return realLangMod;
}
// Every sendMail lands here (the transporter is a stub — nodemailer
// is never loaded and NO real email can ever leave this script).
const sentMails = [];

// ── per-render react shim: feeds initial useState values by call
// order so the DATA branch of a page renders without effects ──
let stateQueue = null;
const reactShim = new Proxy(React, {
  get: (t, name) => {
    if (name === "useState") {
      return (init) => React.useState(stateQueue && stateQueue.length ? stateQueue.shift() : init);
    }
    return React[name];
  },
});

const mocks = {
  "@nextui-org/react": componentProxy(),
  "framer-motion": { __esModule: true, motion: componentProxy(), AnimatePresence: passthrough },
  "lucide-react": componentProxy("span"),
  "next/router": { __esModule: true, useRouter: () => ({ query: { uid: "t1" }, push: () => {}, asPath: "/x" }), default: {} },
  "next/link": { __esModule: true, default: passthrough },
  "react-hot-toast": { __esModule: true, toast: { success: () => {}, error: () => {}, loading: () => {}, remove: () => {} }, default: () => null },
  "@/components/Loader": { __esModule: true, default: () => React.createElement("div", null, "loader") },
  "@/components/ThemeToggle": { __esModule: true, default: () => null },
  "@/components/MentorRead": { __esModule: true, default: (props) => React.createElement("div", null, "mentor:" + ((props.lines || []).length)) },
  "@/components/ReportIssue": { __esModule: true, default: () => null },
  "@/components/NMNContext": {
    __esModule: true,
    useNMNContext: () => ({ userDetails: { email: "me@x.com", user_metadata: { full_name: "Stu Dent" } }, isRouting: false, setCTXSlug: () => {} }),
  },
  "@/utils/DateUtil": {
    __esModule: true,
    CtoLocal: () => ({ date: 9, monthName: "Aug", year: 2026, dayName: "Sun", time: "10:00", amPm: "am" }),
  },
  "@/utils/supabaseClient": { __esModule: true, supabase: supabaseStub, serversupabase: supabaseStub },
  "@/utils/authHeaders": { __esModule: true, getAuthHeaders: async () => ({}) },
  // 2026-08 concept-practice rebuild + vault cap
  "./ImageUploader": { __esModule: true, default: () => null },
  // 2026-09 DSB trainer overhaul: PortalTour is chrome — stub both
  // the component and the first-visit hook so DSBChallenge's own
  // useState order stays the whole stateQueue contract.
  "./PortalTour": {
    __esModule: true,
    default: () => null,
    useFirstVisitTour: () => [false, () => {}],
  },
  // DSBChallenge imports the context RELATIVELY ("./NMNContext") —
  // same stub shape as the "@/components/NMNContext" mock above.
  "./NMNContext": {
    __esModule: true,
    default: () => null,
    useNMNContext: () => ({
      userDetails: { email: "me@x.com", user_metadata: { full_name: "Stu Dent" } },
      isRouting: false,
      setCTXSlug: () => {},
      setSK: () => {},
    }),
  },
  // BadgeVault imports levelFromXp from the heavy DSB page — stub the
  // module, replicate the level thresholds computeBadges cares about.
  "./DSBChallenge": {
    __esModule: true,
    default: () => null,
    levelFromXp: (xp) => ({ level: xp >= 12500 ? 10 : xp >= 7000 ? 8 : xp >= 2400 ? 5 : 1, name: "L", progress: 0, toNext: 0 }),
  },
  // 2026-08 announcements upgrade: pages/api/announce.js is required
  // directly (template + personalization unit tests) — its server
  // deps are stubbed so nodemailer/supabase never load and NO email
  // can ever be sent from this script.
  "@/lib/apiAuth": {
    requireAdmin: async () => ({ email: "admin@x.com", user_metadata: { full_name: "Admin Person" } }),
  },
  "@/lib/emailTransporter": {
    getTransporter: () => ({ sendMail: async (m) => { sentMails.push(m); return {}; } }),
    getFromAddress: () => '"IPM Careers" <info@example.test>',
  },
  "@supabase/supabase-js": { createClient: () => dynamicSupabase },
  // 2026-09 language toggle: delegate to the real lib unless a test
  // forces "hi" (SSR can only ever see the "en" server snapshot).
  "@/lib/lang": {
    __esModule: true,
    useLang: () =>
      forcedLang
        ? { lang: forcedLang, setLang: () => {}, t: (hi, en) => (forcedLang === "hi" ? hi : en) }
        : realLang().useLang(),
    getLang: () => (forcedLang ? forcedLang : realLang().getLang()),
    setLang: () => {},
    pick: (lang, hi, en) => (lang === "hi" ? hi : en),
  },
  // Dashboard chrome children — not under test, stubbed flat.
  "./StudentAttendance": { __esModule: true, default: () => null },
  "./DemoComponent": { __esModule: true, default: () => null },
};

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (Object.prototype.hasOwnProperty.call(mocks, request)) return mocks[request];
  if (
    request === "react" && parent && parent.filename &&
    /pages[\\/]|components[\\/](ConceptGroups|ConceptTestStudent|BadgeVault|MistakeVault|Announcements|DSBChallenge|DailyQuiz|GulpProtocol|SkipOrSolve|Dashboard|WeeklyDI|DailyRCTrainer|DIPracticeArchive|MyForms|FormsTracker|NotificationBell)\.js/.test(parent.filename)
  ) {
    return reactShim;
  }
  if (request.startsWith("@/")) {
    return origLoad.call(this, path.join(root, request.slice(2)), parent, isMain);
  }
  return origLoad.apply(this, arguments);
};

// Transpile project files (JSX + ESM → CJS) on require.
const origJs = Module._extensions[".js"];
Module._extensions[".js"] = function (mod, filename) {
  if (filename.startsWith(root) && !filename.includes("node_modules")) {
    const src = fs.readFileSync(filename, "utf8");
    const needs = /(^|\n)\s*(import|export)\s|<[A-Za-z]/.test(src);
    if (needs) {
      const out = babel.transformSync(src, {
        filename,
        babelrc: false,
        configFile: false,
        presets: [[presetReact, { runtime: "automatic" }]],
        plugins: [cjsPlugin],
      });
      return mod._compile(out.code, filename);
    }
  }
  return origJs(mod, filename);
};

// ── fixtures: the OWNER'S CASE ──────────────────────────────────
// 2026-08 label polish: the subject title is the RAW admin string —
// the pages must render the short name ("SA"), never "(Hash …".
const sec = { id: 1, type: "subject", subject: { title: "SA (Hash IPMAT Mock 3) 2026" }, pos: 4, neg: 1 };
const mod = { id: 10, parent_sub: 1, module: { id: 100 } };
const mockQuestions = [];
const mockReport = [];
let qid = 1;
for (let i = 0; i < 20; i++) { // 20 MCQ right
  mockQuestions.push({ id: qid, parent: 100, seq: qid, type: "options", question: "<p>q</p>", options: [{ title: "A" + qid, isCorrect: true }, { title: "B" + qid }] });
  mockReport.push({ id: qid, value: "1", text: "A" + qid, at: qid * 20 });
  qid++;
}
for (let i = 0; i < 8; i++) { // 8 MCQ wrong
  mockQuestions.push({ id: qid, parent: 100, seq: qid, type: "options", question: "<p>q</p>", options: [{ title: "A" + qid, isCorrect: true }, { title: "B" + qid }] });
  mockReport.push({ id: qid, value: "2", text: "B" + qid, at: qid * 20 });
  qid++;
}
for (let i = 0; i < 3; i++) { // 3 SA wrong — MUST cost 0
  mockQuestions.push({ id: qid, parent: 100, seq: qid, type: "input", question: "<p>q</p>", options: { answer: "42" } });
  mockReport.push({ id: qid, value: "41", at: qid * 20 });
  qid++;
}
for (let i = 0; i < 14; i++) { // unattempted
  mockQuestions.push({ id: qid, parent: 100, seq: qid, type: "options", question: "<p>q</p>", options: [{ title: "A" + qid, isCorrect: true }, { title: "B" + qid }] });
  qid++;
}
const mockResultRow = {
  uid: "r1",
  created_at: "2026-08-09T10:00:00Z",
  user: "me@x.com",
  name: "Stu Dent",
  duration: 3600,
  report: mockReport,
  data: [],
  test_id: { id: 5, title: "QA Sectional 4" },
};

// 2026-08 side-rail retheme fixture: 10-row board so the compact
// leaderboard's top-5 slice, own-row append and "Show top 10" toggle
// are all exercised in the aside of BOTH result pages.
const board10 = {
  top: Array.from({ length: 10 }, (_, i) => ({
    rank: i + 1, name: "P" + (i + 1), scoreMarks: 60 - i, maxMarks: 180,
    attempted: 30, correct: 20, timeMin: 40, isYou: false,
  })),
  you: { rank: 14, name: "Me", scoreMarks: 4, maxMarks: 180, attempted: 6, correct: 1, timeMin: 12, isYou: true },
  totalPlayers: 18,
};

let failed = 0;
function check(cond, label) {
  if (cond) console.log(`  ok  ${label}`);
  else { failed += 1; console.log(`FAIL  ${label}`); }
}
// React SSR interleaves "<!-- -->" between adjacent text nodes —
// strip comments so plain-text substring checks work.
function clean(html) {
  return html.replace(/<!--.*?-->/g, "");
}

// ── 1 · Mock result page ────────────────────────────────────────
console.log("\n[1] pages/mock/result/[uid].js");
const MockResult = require(path.join(root, "pages", "mock", "result", "[uid].js")).default;
{
  // loading branch (no sections/questions yet)
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockResult, { result: mockResultRow })));
  check(html.includes("Loading your result"), "loading state renders without crashing");
}
{
  // DATA branch: feed sections/modules/questions via the useState queue
  // (order: sections, modules, questions, activeVideo, modal,
  //  activeFilter, paletteFilter, leaderboard, prevPlays)
  stateQueue = [[sec], [mod], mockQuestions, undefined, undefined, "all", "all", board10, []];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockResult, { result: mockResultRow })));
  stateQueue = null;
  check(html.includes(">72<"), "hero shows canonical 72 (was 91 under the += neg bug)");
  check(html.includes("/ 180"), "hero max marks / 180 (45 × 4)");
  check(html.includes(">80<"), "Without negatives = 80 (72 + 8 MCQ wrongs; SA wrongs free — not 102)");
  check(!html.includes(">91<") && !html.includes(">102<"), "buggy 91/102 numbers are gone");
  // Phase 15 approved amendment: Wrong cells are COUNT-ONLY (red only
  // where negatives apply) — never "11 · −8" / "3 · costs 0".
  check(html.includes(">11<"), "section table Wrong cell shows the count");
  check(!/·\s*−\d/.test(html.replace(/Wrong · −\d/g, "")) && !html.includes("costs 0"),
    "Wrong cells are count-only (no '· −N' / '· costs 0')");
  check(html.includes("Wrong · −1"), "MCQ wrong badge shows −1");
  check(html.includes("Wrong · 0"), "SA wrong badge shows 0 (no negative)");
  // 2026-08 side-rail retheme assertions
  check((html.match(/Question map/g) || []).length === 1, "ONE question-map card (single header)");
  check((html.match(/>All</g) || []).length === 1, "ONE filter chip row on the whole page");
  check(html.includes("20 correct · 11 wrong · 14 skipped"), "review header shows passive counts");
  check(!html.includes("Marked"), "review header chips are gone (no Marked pill)");
  check(html.includes("Top scorers") && html.includes("P5") && !html.includes("P6"),
    "compact leaderboard renders top 5 (P5 in, P6 collapsed)");
  check(html.includes("You · Me") && html.includes("Show top 10"),
    "compact leaderboard: own row appended + Show top 10 toggle");
  check(html.includes("You vs topper"), "condensed you-vs-topper rows render in the rail");
  // 2026-08 label polish: short section names everywhere the section
  // is named — the raw "(Hash IPMAT Mock 3) 2026" never leaks, and the
  // map label no longer concatenates the module/mock title.
  check(html.includes(">SA<"), "section labels show the SHORT name ('SA')");
  check(!html.includes("(Hash"), "raw parenthetical title never renders");
  check(html.includes(">Time</th>"), "Time column shows when tracked time is healthy (620s)");
}
{
  // THIN-TIME fixture (2026-08 owner feedback): only the 20 correct
  // entries, `at` stamps 1s apart → ~20s tracked in total. The Time
  // column must drop itself entirely (header + cells). With 0 wrongs
  // the quiet-zeros rule also holds: no red anywhere on the page.
  const thinReport = mockReport.slice(0, 20).map((r, i) => ({ ...r, at: i + 1 }));
  const thinResultRow = { ...mockResultRow, duration: null, report: thinReport };
  stateQueue = [[sec], [mod], mockQuestions, undefined, undefined, "all", "all", null, []];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockResult, { result: thinResultRow })));
  stateQueue = null;
  check(!html.includes(">Time</th>"), "Time column self-hides on thin tracked time (<60s)");
  check(html.includes(">0<"), "zero Wrong count still renders");
  check(!html.includes("color:var(--c-danger)"), "quiet zeros: no red text when wrong count is 0");
}

// ── 2 · Concept result page ─────────────────────────────────────
console.log("\n[2] pages/test/result/[uid].js");
const ConceptResult = require(path.join(root, "pages", "test", "result", "[uid].js")).default;
const conceptQuestions = [
  { id: 1, type: "options", question: "<p>q1</p>", options: [{ title: "A", isCorrect: true }, { title: "B" }] },
  { id: 2, type: "options", question: "<p>q2</p>", options: [{ title: "A", isCorrect: true }, { title: "B" }] },
  { id: 3, type: "input", question: "<p>q3</p>", options: { answer: "9" } },
  { id: 4, type: "input", question: "<p>q4</p>", options: { answer: "5" } },
  { id: 5, type: "options", question: "<p>q5</p>", options: [{ title: "A", isCorrect: true }, { title: "B" }] },
];
const conceptResultRow = {
  uid: "c1",
  user: "me@x.com",
  report: [
    { id: 1, type: "options", selectedOption: "1", answer: "A", isCorrect: true, timestamp: 30 },
    { id: 2, type: "options", selectedOption: "2", answer: "B", isCorrect: false, timestamp: 60 },
    { id: 3, type: "input", answer: "8", isCorrect: false, timestamp: 90 }, // SA wrong → 0, not −1
    // historical mis-mark: "5.0" was stored wrong under strict ===; re-derived correct
    { id: 4, type: "input", answer: "5.0", isCorrect: false, timestamp: 120 },
  ],
  duration: 600,
  test_uuid: { id: 77, uuid: "uuid-77", title: "Percentages Basics" },
};
{
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(React.createElement(ConceptResult, { result: conceptResultRow, questions: null })));
  check(html.includes("Loading"), "loading state (questions streaming) renders without crashing");
}
{
  // DATA branch — state order: questions, activeExplanation, activeVideo,
  // activeFilter, luckyIds, luckyBusy, board.
  stateQueue = [conceptQuestions, undefined, undefined, "all", {}, null, board10];
  const html = clean(ReactDOMServer.renderToString(React.createElement(ConceptResult, { result: conceptResultRow, questions: conceptQuestions })));
  stateQueue = null;
  // canonical: correct = q1 + q4(re-derived) = 2 → +8; wrong MCQ = q2 → −1; SA wrong q3 → 0 ⇒ 7/20
  check(html.includes(">7<"), "hero shows canonical 7 (8 − 1; SA wrong free, '5.0' re-derived correct)");
  check(html.includes("/ 20"), "hero max marks / 20 (5 × 4)");
  check(html.includes("Without negatives") && html.includes(">8<"), "without-negatives 8 shown (test has negatives)");
  check(html.includes("Wrong · 0"), "SA wrong badge shows 0");
  check(html.includes("Wrong · −1"), "MCQ wrong badge shows −1");
  // 2026-08 approved preview 1: "You scored N" hero + 4 stat cards
  check(html.includes("You scored") && html.includes("Test result · Concept test"),
    "preview-1 hero: kick line + 'You scored' headline");
  check(html.includes("out of 20") && html.includes("50% accuracy") && html.includes("2 of 4 correct"),
    "hero meta line: out of / accuracy / right-of-attempted");
  check(html.includes("Total score") && html.includes("Accuracy") && html.includes("Time taken"),
    "stat card row renders (Total score / Accuracy / Time taken)");
  check(html.includes("+4 correct · −1 wrong"), "total-score sub reflects the test's config");
  check(html.includes("avg 150s / question"), "time card avg (600s / 4 attempted)");
  check(html.includes("+1 from negatives"), "without-negatives card sub");
  check((html.match(/Question map/g) || []).length === 1, "ONE question-map card, no per-section label");
  check((html.match(/>All</g) || []).length === 1, "ONE filter chip row on the whole page");
  check(html.includes("2 correct · 2 wrong · 1 skipped"), "review header shows passive counts");
  check(html.includes("Top scorers") && html.includes("Show top 10") && html.includes("You · Me"),
    "compact leaderboard rail: top 5 + own row + Show top toggle");
  check(html.includes("You vs topper"), "condensed you-vs-topper rows render in the rail");
  check(html.includes("mentor:"), "MentorRead renders inside the main column");
}

// ── 3 · LeaderboardBlock with a full endpoint payload ───────────
console.log("\n[3] components/LeaderboardBlock.js");
const LeaderboardBlock = require(path.join(root, "components", "LeaderboardBlock.js")).default;
{
  const board = {
    top: [
      { rank: 1, name: "Chitra", scoreMarks: 60, maxMarks: 60, attempted: 15, correct: 15, timeMin: 13, isYou: false },
      { rank: 2, name: "Aditi", scoreMarks: 55, maxMarks: 60, attempted: 15, correct: 14, timeMin: 15, isYou: false },
    ],
    you: { rank: 14, name: "Me", scoreMarks: 4, maxMarks: 60, attempted: 6, correct: 1, timeMin: 12, isYou: true },
    totalPlayers: 14,
    maxMarks: 60,
    top10pctAvg: { count: 2, scoreMarks: 58, attempted: 15, correct: 15, timeMin: 14 },
  };
  const html = clean(ReactDOMServer.renderToString(React.createElement(LeaderboardBlock, { board })));
  check(html.includes("60 / 60"), "marks rendered as '60 / 60' (marks units)");
  check(html.includes("Your test vs. the topper"), "vs-topper table renders");
  check(html.includes("13 min") && html.includes("15") && !/>—</.test(html), "topper attempted/correct/time filled — no '—' cells");
  check(html.includes("You · Me"), "your own row (rank 14) appended below top 10");
}

// ── 4 · Mock analytics page (Phase 15 journey redesign) ─────────
console.log("\n[4] pages/mock/analytics/[uid].js");
const MockAnalytics = require(path.join(root, "pages", "mock", "analytics", "[uid].js")).default;
// Cross-mock journey fixture (what /api/mock-journey returns): three
// full mocks, current test (id 5) last, scores climbing.
const journeyFixture = [
  { testId: 3, title: "Hash 18", uid: "j1", created_at: "2026-07-01", score: 46, maxMarks: 180, attempted: 24, correct: 14, wrong: 10, totalQuestions: 45, accuracy: 58, sectionCount: 2, saSkipped: 5, rank: 17, totalPlayers: 18, topperScore: 120, batchAvg: 60,
    perSection: [ { title: "Quantitative Ability", score: 30, max: 120, correct: 9, wrong: 6, attempted: 15, total: 30, pct: 25 }, { title: "Verbal", score: 16, max: 60, correct: 5, wrong: 4, attempted: 9, total: 15, pct: 27 } ] },
  { testId: 4, title: "Hash 19", uid: "j2", created_at: "2026-07-15", score: 58, maxMarks: 180, attempted: 28, correct: 16, wrong: 12, totalQuestions: 45, accuracy: 57, sectionCount: 2, saSkipped: 4, rank: 16, totalPlayers: 18, topperScore: 126, batchAvg: 64,
    perSection: [ { title: "Quantitative Ability", score: 40, max: 120, correct: 11, wrong: 4, attempted: 15, total: 30, pct: 33 }, { title: "Verbal", score: 18, max: 60, correct: 5, wrong: 2, attempted: 7, total: 15, pct: 30 } ] },
  { testId: 5, title: "Hash 20", uid: "r1", created_at: "2026-08-09", score: 72, maxMarks: 180, attempted: 31, correct: 20, wrong: 11, totalQuestions: 45, accuracy: 65, sectionCount: 2, saSkipped: 3, rank: 14, totalPlayers: 18, topperScore: 120, batchAvg: 66,
    perSection: [ { title: "Quantitative Ability", score: 52, max: 120, correct: 14, wrong: 6, attempted: 20, total: 30, pct: 43 }, { title: "Verbal", score: 20, max: 60, correct: 6, wrong: 5, attempted: 11, total: 15, pct: 33 } ] },
];
{
  // loading branch
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: mockResultRow })));
  check(html.includes("Loading your analytics"), "loading state renders without crashing");
}
{
  // DATA branch (state order: sections, modules, questions, journey)
  stateQueue = [[sec], [mod], mockQuestions, journeyFixture];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: mockResultRow })));
  stateQueue = null;
  check(html.includes("Score across mocks"), "journey card renders");
  check(html.includes("Climbing: 3 mocks, +26 marks"), "journey title from canonical scores (46 → 72)");
  check(html.includes("gap now") && html.includes("48 marks"), "topper gap footer (120 − 72 = 48)");
  check(html.includes("#14"), "rank strip shows current rank");
  check(html.includes("from #16 last mock"), "rank delta vs previous mock");
  check(html.includes("65%"), "accuracy is recomputed (20 of 31 attempted = 65%)");
  check(html.includes("Sections across mocks"), "section sparklines render");
  check(html.includes("Where the time goes"), "time card renders (report has at stamps)");
  check(html.includes("Quick") && html.includes("Slow"), "speed × accuracy quadrant renders");
  check(html.includes("Rushed answers cost you"), "rushed-wrongs habit fires (all wrongs under 30s)");
  check(!html.includes("Free marks left behind"), "SA habit stays silent (fixture attempted all SA)");
}
{
  // fewer than 2 full mocks → quiet empty state
  stateQueue = [[sec], [mod], mockQuestions, [journeyFixture[2]]];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: mockResultRow })));
  stateQueue = null;
  check(html.includes("one point is not a line"), "single-mock empty state renders");
}
{
  // 4a1b · same-exam journey (2026-09 owner feedback): a mock from a
  // DIFFERENT category must not appear in this mock's journey views.
  const mixed = [
    ...journeyFixture.map((m) => ({ ...m, category: 13 })),
    { ...journeyFixture[0], testId: 99, title: "ROHTAK-INTRUDER", category: 14 },
  ];
  stateQueue = [[sec], [mod], mockQuestions, mixed];
  const htmlMix = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: { ...mockResultRow, test_id: { ...mockResultRow.test_id, category: 13 } } })));
  stateQueue = null;
  check(!htmlMix.includes("ROHTAK-INTRUDER") && htmlMix.includes("Score across mocks"),
    "same-exam journey: other-category mocks are filtered out of the trend");
}
{
  // 4a2 · viewer-identity gate: an admin opening a STUDENT's link must
  // not see their own journey mixed into the student's report.
  stateQueue = [[sec], [mod], mockQuestions, journeyFixture];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: { ...mockResultRow, user: "someone.else@x.com" } })));
  stateQueue = null;
  check(html.includes("Viewing another student") && !html.includes("Score across mocks"),
    "viewer gate: cross-mock views hidden + note shown on another student's play");
  check(html.includes("marks ledger"),
    "viewer gate: play-local views (ledger) still render for the admin");

  // admin path (adminView=true, journey fetched with ?as=): the full
  // student journey renders under an explicit admin note.
  // state order: sections, modules, questions, journey, profileCat,
  // catOverride, adminView
  stateQueue = [[sec], [mod], mockQuestions, journeyFixture, null, null, true];
  const htmlAdmin = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: { ...mockResultRow, user: "someone.else@x.com" } })));
  stateQueue = null;
  check(htmlAdmin.includes("Admin view") && htmlAdmin.includes("Score across mocks"),
    "admin view: student's journey renders with the admin note");
  check(!htmlAdmin.includes("Viewing another student"),
    "admin view: the gated note is gone");

  // non-admin confirmed (blocked=true): full block screen, no report
  // state order: sections, modules, questions, journey, profileCat,
  // catOverride, adminView, blocked
  stateQueue = [[sec], [mod], mockQuestions, [], null, null, false, true];
  const htmlBlocked = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: { ...mockResultRow, user: "someone.else@x.com" } })));
  stateQueue = null;
  check(htmlBlocked.includes("belongs to another student") && !htmlBlocked.includes("marks ledger"),
    "owner lock: non-admin gets the block screen, not the report");
}
{
  // 4b · v5 additions: marks ledger + next moves + no denominators
  stateQueue = [[sec], [mod], mockQuestions, journeyFixture];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MockAnalytics, { result: mockResultRow })));
  stateQueue = null;
  check(html.includes("marks ledger") && html.includes("banked"),
    "v5 ledger: bar + 'banked' segment render");
  check(html.includes("Claim the pile"),
    "v5 moves: unopened-questions move fires (fixture leaves 14 unattempted)");
  check(html.includes("Batch avg"), "v5 hero: batch average stat renders");
  check(!/#\d+\s*\/\s*\d+/.test(html) && !html.includes("percentile"),
    "owner rules: no rank denominators, no percentiles anywhere");
}
{
  // 4c · lib/paperCutoffs — category-wise reality check (pure)
  const pc = require(path.join(root, "lib", "paperCutoffs.js"));
  const indoreSecs = [
    { title: "SA", score: 30, max: 60 },
    { title: "MCQ", score: 60, max: 120 },
    { title: "VA", score: 100, max: 180 },
  ];
  const r1 = pc.realityCheck(79, indoreSecs, 190, 360, "General"); // Indore 2024
  check(r1 && r1.kind === "indore" && r1.rows.length === 3 &&
    r1.rows[0].need === 24 && r1.rows[1].need === 35 && r1.rows[2].need === 113,
    "cutoffs: Indore 2024 General gates are 24/35/113 (RTI)");
  check(r1.rows[0].cleared === true && r1.rows[1].cleared === true && r1.rows[2].cleared === false,
    "cutoffs: gate verdicts computed per section (VA 100 < 113 fails)");
  check(r1.doors.some((d) => d.label.indexOf("Ranchi") !== -1 && d.need === 186 && d.cleared === true),
    "cutoffs: Ranchi door on Indore 2024 paper (overall 186, 190 clears)");
  const r1sc = pc.realityCheck(79, indoreSecs, 190, 360, "SC");
  check(r1sc.rows[0].need === 12 && r1sc.rows[1].need === 18 && r1sc.rows[2].need === 60,
    "cutoffs: category switch — SC gates 12/18/60");
  const badScale = pc.realityCheck(79, [{ title: "SA", score: 30, max: 56 }, indoreSecs[1], indoreSecs[2]], 190, 356, "General");
  check(badScale === null, "cutoffs: scale mismatch hides the card (partial paper)");
  const r2 = pc.realityCheck(237, [], 380, 480, "General"); // Rohtak 2023
  check(r2 && r2.kind === "rohtak" && r2.rows[0].need === 409 && r2.rows[0].cleared === false,
    "cutoffs: Rohtak 2023 overall 409, 380 falls short");
  check(pc.realityCheck(237, [], 380, 476, "General") === null,
    "cutoffs: Rohtak partial paper (476 ≠ 480) hides the card");
  const r3 = pc.realityCheck(229, [], 300, 400, "General"); // JIPMAT 2024
  check(r3 && r3.kind === "jipmat" && r3.rows.some((x) => x.need === 292 && x.cleared === true),
    "cutoffs: JIPMAT 2024 Bodh Gaya lowest admit 292, 300 clears");
  check(pc.realityCheck(226, [], 300, 400, "General") === null,
    "cutoffs: JIPMAT 2021 (no published data) hides the card");
  check(pc.realityCheck(231, [], 100, 200, "General") === null &&
    pc.realityCheck(224, [], 100, 200, "General") === null,
    "cutoffs: Kozhikode & Bangalore papers never show a card");
}

// ── 5 · Concept practice pages (2026-08 correction) ─────────────
// OUTER page (ConceptGroups) must be the ORIGINAL collections
// design — the preview-2 rebuild was applied to the wrong page and
// has been reverted. INNER page (ConceptTestStudent) now carries
// the approved preview-2 layout, adapted to topics.
console.log("\n[5a] components/ConceptGroups.js — restored collections page");
{
  const src5 = fs.readFileSync(path.join(root, "components", "ConceptGroups.js"), "utf8");
  check(!src5.includes("buildChapterModel"), "no buildChapterModel — preview-2 rewrite is gone");
  check(src5.includes("Phase 12 Ship D"), "old collections header comment is back");
  check(src5.includes("Topics started") && src5.includes("Weak areas"),
    "old collections markup markers (KPI labels) present");
  check(src5.includes("children({ group: selectedGroup, clearSelection })"),
    "old render-prop contract: children({ group, clearSelection }) — no initialCat");
}
const ConceptGroups = require(path.join(root, "components", "ConceptGroups.js")).default;
{
  // loading branch renders without crashing
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(
    React.createElement(ConceptGroups, { type: "concept", role: "user", title: "x" }, () => React.createElement("div"))
  ));
  check(html.length > 0, "collections page loading state renders without crashing");
}

console.log("\n[5b] components/ConceptTestStudent.js — card-grid topics page (preview-topics-v6)");
const ConceptTestStudent = require(path.join(root, "components", "ConceptTestStudent.js")).default;
const cats5 = [
  { id: 11, parent: 1, title: "Number System" },
  { id: 12, parent: 1, title: "AP/GP" },
  { id: 13, parent: 1, title: "Functions" },
  { id: 14, parent: 1, title: "Alligations & Mixtures" },
];
const mcats5 = [
  { id: 111, parent: 11, title: "Easy (Number System)" },
  { id: 112, parent: 11, title: "Hard (Number System)" },
  { id: 121, parent: 12, title: "Easy (AP/GP)" },
  { id: 122, parent: 12, title: "Moderate (AP/GP)" },
  { id: 123, parent: 12, title: "Hard (AP/GP)" },
  { id: 131, parent: 13, title: "Easy (Functions)" },
  { id: 132, parent: 13, title: "Hard (Functions)" },
  { id: 141, parent: 14, title: "Easy (Mixtures)" },
  { id: 142, parent: 14, title: "Moderate (Mixtures)" },
  { id: 143, parent: 14, title: "Hard (Mixtures)" },
];
const levelsByMCat5 = {
  111: [{ id: 1, uuid: "u-ns-e1" }, { id: 2, uuid: "u-ns-e2" }],
  112: [{ id: 3, uuid: "u-ns-h" }],
  121: [{ id: 4, uuid: "u-ap-e" }],
  122: [{ id: 5, uuid: "u-ap-m" }],
  123: [{ id: 6, uuid: "u-ap-h" }],
  131: [{ id: 7, uuid: "u-fn-e" }],
  132: [{ id: 8, uuid: "u-fn-h" }],
  141: [{ id: 9, uuid: "u-mx-e" }],
  142: [{ id: 10, uuid: "u-mx-m" }],
  143: [{ id: 11, uuid: "u-mx-h" }],
};
const counts5 = Object.fromEntries(Object.entries(levelsByMCat5).map(([k, v]) => [k, v.length]));
// NS: 2 of 3 attempted, both failed → in progress + weak (suggested).
// AP/GP: 1 of 3 done (latest play) → Continue card, next = Moderate.
// Functions: all attempted → mastered. Mixtures: untouched.
const plays5 = {
  "u-ns-e1": { uid: "p1", score: 6, isPassed: false, created_at: "2026-08-06T10:00:00Z" },
  "u-ns-e2": { uid: "p2", score: 8, isPassed: false, created_at: "2026-08-08T10:00:00Z" },
  "u-ap-e": { uid: "p3", score: 32, isPassed: true, created_at: "2026-08-10T10:00:00Z" },
  "u-fn-e": { uid: "p4", score: 30, isPassed: true, created_at: "2026-08-01T10:00:00Z" },
  "u-fn-h": { uid: "p5", score: 28, isPassed: true, created_at: "2026-07-30T10:00:00Z" },
};
{
  // loading branch
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(
    React.createElement(ConceptTestStudent, { group: 1, role: "user", onBack: () => {} })
  ));
  check(html.length > 0, "topics page loading state renders without crashing");
}
{
  // DATA branch — state order: categories, gamecategories,
  // testCountByMCat, levelsByMCat, loading, activeLevel, levelData,
  // plays, statusFilter, topicQuery, autoOpened.
  stateQueue = [cats5, mcats5, counts5, levelsByMCat5, false, null, null, plays5, null, "", false];
  const html = clean(ReactDOMServer.renderToString(
    React.createElement(ConceptTestStudent, { group: 1, role: "user", onBack: () => {} })
  ));
  stateQueue = null;
  const src5b = fs.readFileSync(path.join(root, "components", "ConceptTestStudent.js"), "utf8");
  check(html.includes("Back to collections") && html.includes("Master each topic"),
    "back button + page heading block kept");
  check(!src5b.includes("PanelRow") && !html.includes("Clear all"),
    "left filter panel is gone (no PanelRow, no Clear all)");
  check(html.includes("Search a topic") && html.includes("Status:") && html.includes(">All</b>"),
    "search pill + single 'Status: All' dropdown pill render");
  check(html.includes("Continue AP/GP") && html.includes("1 of 3 done") && html.includes("next: Moderate") && html.includes("you left it") && html.includes("Resume"),
    "continue banner: title + 'k of n done · next · you left it' + Resume");
  check(html.includes("Suggested for you") && html.includes("from your scores and your Vault"),
    "suggested group label with Vault-aware copy");
  check(html.includes("worth a revisit") && html.includes("Revise →") && html.includes("var(--c-danger-soft)"),
    "suggested card: reason meta + Revise CTA + danger-tint tile");
  check(html.includes("All topics · 4") && html.includes("3 tests · Easy → Difficult"),
    "'All topics · N' label + untouched meta with level range");
  check(html.includes("Not started yet") && html.includes("Start →") && html.includes("Continue →"),
    "card states: Not started yet / Start / Continue");
  check(html.includes("mastered · all passed") && html.includes("Review →"),
    "mastered card: green-state foot + muted Review CTA");
  check(html.includes(">NS<") && html.includes(">AP<") && html.includes(">FU<"),
    "tile abbrevs render (NS / AP / FU via sectionAbbrev logic)");
  check(html.includes("minmax(280px"), "card grid uses repeat(auto-fill, minmax(280px, 1fr))");
  check(html.includes("ds-stat-value") && html.includes("td-lift"),
    "SectionRow anatomy reused (serif count + lift hover)");
}
{
  // live search: query "AP" must keep AP/GP and drop Number System
  stateQueue = [cats5, mcats5, counts5, levelsByMCat5, false, null, null, plays5, null, "AP", false];
  const html = clean(ReactDOMServer.renderToString(
    React.createElement(ConceptTestStudent, { group: 1, role: "user", onBack: () => {} })
  ));
  stateQueue = null;
  const allIdx = html.indexOf("All topics");
  const tail = allIdx >= 0 ? html.slice(allIdx) : "";
  check(tail.includes("AP/GP") && !tail.includes("Alligations"), "search filters the All-topics rows live");
}

// ── 6 · BadgeVault (2026-08 hard cap: EXACTLY 7 tiles, no expansion) ──
console.log("\n[6] components/BadgeVault.js");
const BadgeVault = require(path.join(root, "components", "BadgeVault.js")).default;
const { compactShelf: shelf6, computeBadges: badges6 } = require(path.join(root, "components", "BadgeVault.js"));
const stats6 = { streak_days: 7, mock_count: 1, test_count: 30, sos_best: 65, sos_perfect: false, sd_best: 5, gulp_best: 100, duel_wins: 1, air1_slain: false };
{
  stateQueue = [stats6];
  const html = clean(ReactDOMServer.renderToString(React.createElement(BadgeVault, { userData: { email: "me@x.com" }, totalXp: 500 })));
  stateQueue = null;
  check(html.includes("Your vault"), "vault card renders");
  // each tile carries the distinctive tile padding exactly once
  const tiles = (html.match(/padding:13px 4px 9px/g) || []).length;
  check(tiles === 7, `exactly 7 tiles render (got ${tiles})`);
  check(!html.includes("View full vault") && !html.includes("Show less"),
    "no 'View full vault' / 'Show less' — the cap is hard");
  check(!html.includes("AIR 1 Material"), "far-off badges stay hidden (no expanded mode)");
  check(!html.includes("Skill Trainers") && !html.includes("✓ Unlocked"),
    "elongated sectioned list is gone (no section headers / list markers)");
}
{
  // pure-logic cap: the shelf is exactly 7 for a sparse profile too
  // (0 unlocked → 7 closest locked fill the shelf)
  const sparse = shelf6(badges6({}, 0));
  check(sparse.length === 7 && sparse.every((b) => !b.unlocked),
    "compactShelf fills to exactly 7 even with nothing unlocked");
}

// ── 7 · MistakeVault (due-count reconcile: hero vs chapter chips) ──
// Fixture built so the chapters' due sum (14) ≠ the old hero number
// (the capped 12): 9 due in Algebra + 5 due in Geometry, plus one
// upcoming and one mastered. The hero must say "12 of 14 due" (cap
// kept, copy honest) and the chips must sum to the same 14.
console.log("\n[7] components/MistakeVault.js");
const MistakeVault = require(path.join(root, "components", "MistakeVault.js")).default;
const mk7 = (id, chapter, extra) => ({
  question_id: id,
  title: "Q" + id,
  question: "<p>q</p>",
  options: [{ title: "A", isCorrect: true }, { title: "B" }],
  chapter,
  test_title: chapter + " Test",
  wrong_count: 1,
  last_wrong_at: "2026-07-01T00:00:00Z", // long past day-3 → due today
  streak: 0,
  last_redo_at: null,
  last_reason: null,
  ...extra,
});
const items7 = [];
for (let i = 1; i <= 9; i++) items7.push(mk7(i, "Algebra"));
for (let i = 10; i <= 14; i++) items7.push(mk7(i, "Geometry"));
// one Geometry item not yet due (missed moments ago → due in 3 days)
items7.push(mk7(15, "Geometry", { last_wrong_at: new Date().toISOString() }));
// one mastered Algebra item (streak 3) — in the vault, never "due"
items7.push(mk7(16, "Algebra", { streak: 3 }));
{
  // state order: items, redosToday, phase, queue, qi, picked, reveal,
  // flash, moves, openChapter, sourceFilter, lastCorrect, showHow,
  // ownItems, pyqItems, guessItems, showGuessBanner, showAdd, addQ,
  // addChapter, addAnswer, addSaving, explain, doubtsToday.
  stateQueue = [items7, 0, "home", [], 0, null, false, null, [], null, null, null, false, [], [], [], false, false, "", "", "", false, null, 0];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MistakeVault, { userData: { email: "me@x.com" } })));
  stateQueue = null;
  check(html.includes("Starting with 12 of 14 due today"),
    "hero is honest about the cap: 'Starting with 12 of 14 due today'");
  check(html.includes("9 due today") && html.includes("5 due today"),
    "chapter chips show per-chapter due (9 + 5 = the hero's 14)");
  check(!html.includes("14 questions due") && !html.includes("12 questions due"),
    "old flat 'N questions due' copy is gone when a backlog exists");
  check(html.includes(">16<"), "stat line: 16 in the vault (all items incl. mastered)");
  check(html.includes(">2<"), "stat line: 2 chapters — same dataset as the chip rows");
}
{
  // no backlog: 3 due only → plain copy, no "Starting with"
  stateQueue = [items7.slice(0, 3), 0, "home", [], 0, null, false, null, [], null, null, null, false, [], [], [], false, false, "", "", "", false, null, 0];
  const html = clean(ReactDOMServer.renderToString(React.createElement(MistakeVault, { userData: { email: "me@x.com" } })));
  stateQueue = null;
  // SSR escapes the apostrophe ("you&#x27;re") — match around it
  check(html.includes("3 questions due") && /then you.{0,8}re clear/.test(html) && !html.includes("Starting with"),
    "under the cap the copy stays simple: '3 questions due … then you're clear'");
}

// ── 7f · Foundation plan (2026-10-31 owner directive) ───────────
// Target IPMAT 2029+ (or Class 9/10 with no year) starts with Number
// System → Percentage → Ratio and Proportion → Average; 2027/2028 keep
// the weak-chapter-first plan. A new student must NOT get Alligations.
console.log("\n[7f] foundation plan by target year");
{
  const { buildPlan } = require(path.join(root, "components", "AdaptivePlan.js"));
  const { isFoundation } = require(path.join(root, "lib", "studyStage.js"));
  const ch = (id, chapter, tests = 0, attempted = 0, correct = 0) => ({ chapter_id: id, chapter, tests, attempted, correct, tests_today: 0 });
  const fresh = [ch(64, "Alligations & Mixtures "), ch(67, "Average"), ch(50, "Number System"), ch(75, "Percentage"), ch(136, "Ratio and Proportion "), ch(154, "TSD")];
  const f = buildPlan(fresh, 0, { foundation: true });
  check(f.task2.chapter === "Number System" && f.task3.chapter === "Percentage",
    "brand-new foundation student: Number System then Percentage (not Alligations)");
  const shaky = fresh.map((c) => (c.chapter === "Percentage" ? ch(75, "Percentage", 2, 20, 8) : c.chapter === "Number System" ? ch(50, "Number System", 2, 20, 18) : c));
  check(buildPlan(shaky, 0, { foundation: true }).task2.chapter === "Percentage",
    "foundation: a shaky foundation chapter comes before untouched ones");
  const weak = fresh.map((c) => (c.chapter === "TSD" ? ch(154, "TSD", 2, 20, 6) : c));
  check(buildPlan(weak, 0, {}).task2.chapter === "TSD" && buildPlan(weak, 0, { foundation: true }).task2.chapter === "Number System",
    "2027/2028 keep weak-chapter-first; foundation still starts with the basics");
  check(isFoundation({ targetYear: "2029" }) && isFoundation({ targetYear: 2030 }) && !isFoundation({ targetYear: "2028" }) && !isFoundation({ targetYear: "2027", cls: "Class 10" }),
    "target year decides: 2029/2030 foundation, 2027/2028 not");
  check(isFoundation({ cls: "Class 10" }) && isFoundation({ cls: "Class 9" }) && !isFoundation({ cls: "Class 11" }) && !isFoundation({}),
    "no year saved: Class 9/10 → foundation, others not");
}

// ── 8 · Featured-mock priority (lib/featuredMock.js) ────────────
// The Dashboard/MockTests live-banner pick is a pure helper so the
// rule is testable without SSR: featured live beats earlier-ending
// non-featured; several featured → soonest-ending featured; no
// featured → the old ends-soonest behaviour.
console.log("\n[8] lib/featuredMock.js — featured-wins selection");
{
  const { pickLiveMock } = require(path.join(root, "lib", "featuredMock.js"));
  const at = (h) => new Date(Date.UTC(2026, 7, 23, h));
  const plain1 = { title: "plain ends 1h", endsAt: at(1), config: {} };
  const plain9 = { title: "plain ends 9h", endsAt: at(9), config: {} };
  const feat5 = { title: "featured ends 5h", endsAt: at(5), config: { featured: true } };
  const feat3 = { title: "featured ends 3h", endsAt: at(3), config: { featured: true } };
  check(pickLiveMock([plain1, feat5]).title === "featured ends 5h",
    "featured live beats an earlier-ending non-featured mock");
  check(pickLiveMock([plain1, feat5, feat3]).title === "featured ends 3h",
    "multiple featured → soonest-ending featured wins");
  check(pickLiveMock([plain9, plain1]).title === "plain ends 1h",
    "no featured → old behaviour (soonest-ending live mock)");
  check(pickLiveMock([]) === null && pickLiveMock(null) === null,
    "empty / missing list → null");
  const mtShape = [
    { test: { config: {} }, endsAt: at(1), tag: "a" },
    { test: { config: { featured: true } }, endsAt: at(4), tag: "b" },
  ];
  check(pickLiveMock(mtShape, (x) => x.test.config).tag === "b",
    "config accessor form (MockTests {test} shape) works");
}

// ── 9 · Announcements admin tool renders ────────────────────────
console.log("\n[9] components/Announcements.js");
const Announcements = require(path.join(root, "components", "Announcements.js")).default;
{
  stateQueue = null;
  const html = clean(ReactDOMServer.renderToString(React.createElement(Announcements)));
  check(html.includes("Email the students"), "page heading renders");
  check(html.includes(">Subject</label>") && html.includes("What lands in the inbox line"),
    "subject input (label + placeholder) renders");
  check(html.includes("blank lines become paragraphs"), "message textarea renders");
  check(html.includes("Audience:") && html.includes("All students"),
    "audience PillDropdown renders with the All-students default");
  check(html.includes("Send test to me"), "send-test-to-me button renders");
  check(html.includes("Send to students"), "send-to-students button renders");
  check(html.includes("New mock is live"), "quick-fill template chip renders");
  check(!html.includes("This emails"), "confirm step hidden until a count is fetched");
  check(html.includes("becomes the student"), "{{name}} personalization note near the heading field");
  check(!html.includes("Mock banner"), "mock-mode fields hidden in plain mode");
}
{
  // MOCK MODE: state after the "New mock is live" quick-fill ran.
  // State order: mode, subject, heading, message, ctaLabel, ctaUrl,
  // mockName, mockMeta, mockWindow, stats, tips, afterTitle,
  // afterText, afterLinkLabel, afterLinkUrl, audience, sendingTest,
  // counting, confirmTotal, sending, result.
  stateQueue = [
    "mock",
    "New mock live: IIM Bangalore UG Mock 1",
    "A new mock is live, {{name}}.",
    "The window is open on your portal — and this one is free for everyone.",
    "",
    "https://study.ipmcareer.com",
    "IIM Bangalore UG Mock 1",
    "Real exam pattern · 135 minutes · attempt in one sitting. Your analysis unlocks the moment you submit.",
    "open now · free for every aspirant",
    [
      { label: "QA & DI", count: "30", note: "65 min · +3 / −1" },
      { label: "Logical Reasoning", count: "15", note: "35 min · +3 / −1" },
      { label: "VARC", count: "15", note: "35 min · +3 / −1" },
    ],
    "Tip one about section order\nTip two — accuracy beats attempts\nTip three review same day",
    "After you submit",
    "Score, leaderboard, section-wise accuracy and full solutions — instantly.",
    "Open the portal →",
    "https://study.ipmcareer.com",
    "all",
    false,
    false,
    null,
    false,
    null,
  ];
  const html = clean(ReactDOMServer.renderToString(React.createElement(Announcements)));
  stateQueue = null;
  check(html.includes("Plain announcement"), "mock mode shows the back-to-plain link");
  check(html.includes('value="IIM Bangalore UG Mock 1"'), "mock-name field prefilled");
  check(html.includes("Real exam pattern"), "meta-line field prefilled");
  check(html.includes("free for every aspirant"), "window-line field prefilled");
  check(html.includes("Logical Reasoning") && html.includes("VARC"),
    "three stat rows render (label/count/note triplets)");
  check(html.includes("accuracy beats attempts"), "tips textarea prefilled (one per line)");
  check(html.includes('value="After you submit"') && html.includes("Score, leaderboard"),
    "after-submit title + text fields prefilled");
  check(html.includes('value="Open the portal →"'), "after-submit link label prefilled");
  check(!html.includes("Button label (optional)"), "plain CTA-label input hidden in mock mode");
}
{
  // SPECIFIC-BATCHES MODE (2026-08 batch targeting). State order now
  // ends …, audience, sendingTest, counting, confirmTotal, sending,
  // result, batchList, selectedBatchIds (new hooks appended LAST so
  // the older fixtures above keep their queue alignment).
  const emptyStats = [
    { label: "", count: "", note: "" },
    { label: "", count: "", note: "" },
    { label: "", count: "", note: "" },
  ];
  const batchFixture = [
    { id: 53, title: "Lt- 2 Batch", active: true },
    { id: 54, title: "Pioneers Batch", active: true },
    { id: 20, title: "LT-1 & 2", active: false },
  ];
  const batchesQueue = (selected) => [
    "plain", "Subject line", "", "Body message", "", "",
    "", "", "", emptyStats.map((s) => ({ ...s })), "", "", "", "", "",
    "batches", false, false, null, false, null,
    batchFixture, selected,
  ];
  const goldFillCount = (html) =>
    (html.match(/background:var\(--c-brand-gold\)[;"]/g) || []).length;
  const sendBtnDisabled = (html) => {
    const idx = html.indexOf("Send to students");
    const open = html.lastIndexOf("<button", idx);
    return html.slice(open, idx).includes("disabled");
  };

  // 0 selected — checklist renders, send gated shut
  stateQueue = batchesQueue([]);
  const html0 = clean(ReactDOMServer.renderToString(React.createElement(Announcements)));
  stateQueue = null;
  check(html0.includes(">Specific batches<"), "audience pill shows 'Specific batches'");
  check(html0.includes("Pick batches"), "checklist panel revealed in specific-batches mode");
  check(html0.includes("Lt- 2 Batch") && html0.includes("Pioneers Batch") && html0.includes("LT-1 &amp; 2"),
    "all fixture batch rows render (active + inactive)");
  check((html0.match(/>ACTIVE</g) || []).length === 2,
    "ACTIVE chip on exactly the two active batches");
  check(html0.includes("0 selected"), "quiet 'n selected' line shows 0");
  check(sendBtnDisabled(html0), "Send button DISABLED at 0 batches selected (subject/message filled)");
  check(goldFillCount(html0) === 1, "no gold-filled checkbox yet (only the send pill is gold)");

  // 2 selected — send unlocked, boxes filled gold
  stateQueue = batchesQueue([53, 54]);
  const html2 = clean(ReactDOMServer.renderToString(React.createElement(Announcements)));
  stateQueue = null;
  check(html2.includes("2 selected"), "quiet line updates to '2 selected'");
  check(!sendBtnDisabled(html2), "Send button ENABLED once ≥1 batch is picked");
  check(goldFillCount(html2) === 3, "two 15px checkboxes carry the gold fill when on (+ send pill)");
  check(html2.includes("width:15px") && html2.includes("border-radius:5px"),
    "checkbox anatomy: 15px square, rounded-5 (concept filter panel grammar)");

  // plain mode never leaks the checklist
  stateQueue = null;
  const htmlPlain = clean(ReactDOMServer.renderToString(React.createElement(Announcements)));
  check(!htmlPlain.includes("Pick batches"), "checklist hidden for the All-students default");
}

// ── 10 · /api/announce — approved template + personalization ────
// The template function is exported for testing; its server deps
// are mocked above, so requiring the route touches no SMTP/DB.
console.log("\n[10] pages/api/announce.js — approved email design + {{name}}");
const ann = require(path.join(root, "pages", "api", "announce.js"));
{
  const { personalize } = ann;
  check(personalize("A new mock is live, {{name}}.", "Rishita Gupta") === "A new mock is live, Rishita.",
    "'…, {{name}}.' + 'Rishita Gupta' → '…, Rishita.' (first name only)");
  check(personalize("A new mock is live, {{name}}.", null) === "A new mock is live.",
    "no name: comma + token removed, period stays");
  check(personalize("Welcome {{name}} to the portal", null) === "Welcome to the portal",
    "no name, no comma: space + token removed cleanly");
  check(personalize("Hi {{name}}, your analysis is ready.", "Aman Verma") === "Hi Aman, your analysis is ready.",
    "message body token replacement");
}
{
  // PLAIN template — approved shell markers.
  const html = ann.announceTemplate({
    heading: "A new mock is live, {{name}}.",
    message: "First para.\n\nSecond para.",
    ctaLabel: "Open the portal →",
    ctaUrl: "https://study.ipmcareer.com",
    template: "plain",
    mock: null,
    recipientName: "Rishita Gupta",
  });
  check(html.includes("#6B2D82") && html.includes("STUDY PORTAL"),
    "header row: purple IPM CAREERS + grey caps STUDY PORTAL");
  check(html.includes("#FFFDF8") && html.includes("#EFE8DA"),
    "cream page bg + #FFFDF8 card");
  check(html.includes('>Rishita.</span>') && html.includes("font-style:italic;color:#B8730A"),
    "headline: gold italic personalized first name (period inside the span)");
  check(html.includes("First para.") && html.includes("Second para."),
    "message paragraphs render");
  check(html.includes("Open the portal →") && html.includes("#C98A1B"),
    "plain mode: dark-gold CTA pill renders");
  check(!html.includes("#FBEFD3"), "no gold mock banner without mock data");
  // 2026-08 owner edit: address removed, helpline changed.
  check(html.includes("+91 82994 70392") && !html.includes("Vijay Nagar"),
    "footer: helpline updated, address removed");
  check(html.includes("study account") && html.includes("&copy; 2026"),
    "footer: account line + copyright");
}
{
  // MOCK template — full data.
  const html = ann.announceTemplate({
    heading: "A new mock is live, {{name}}.",
    message: "The window is open.",
    ctaLabel: null,
    ctaUrl: null,
    template: "mock",
    mock: {
      name: "IIM Bangalore UG Mock 1",
      metaLine: "Real exam pattern · 135 minutes · attempt in one sitting.",
      windowLine: "open now · free for every aspirant",
      stats: [
        { label: "QA & DI", count: "30", note: "65 min · +3 / −1" },
        { label: "Logical Reasoning", count: "15", note: "35 min · +3 / −1" },
        { label: "VARC", count: "15", note: "35 min · +3 / −1" },
      ],
      tips: ["Tip one", "Tip two", "Tip three"],
      afterTitle: "After you submit",
      afterText: "Score, leaderboard, accuracy and solutions — instantly.",
      afterLinkLabel: "Open the portal →",
      afterLinkUrl: "https://study.ipmcareer.com",
    },
    recipientName: null,
  });
  check(html.includes("A new mock is live.") && !html.includes("{{name}}"),
    "no-name heading collapses to 'A new mock is live.'");
  check(html.includes("#FBEFD3") && html.includes("#EAD9AE"),
    "gold banner (#FBEFD3/#EAD9AE) renders when mock data present");
  check(html.includes("Mock window is open") && html.includes(">NEW</span>"),
    "banner: caps label + serif mock name + NEW outline chip");
  check(html.includes('href="https://study.ipmcareer.com"') && html.includes("Attempt &rarr;"),
    "Attempt pill defaults to https://study.ipmcareer.com");
  check(html.includes("QA &amp; DI") && html.includes(">30</div>") && html.includes("Logical Reasoning") && html.includes("VARC"),
    "3-cell stat strip (label / big serif count / note)");
  check(html.includes("Before you start") &&
    (html.match(/font-size:14px;color:#B8730A/g) || []).length === 3,
    "before-you-start: gold caps label + 3 serif gold numerals");
  check(html.includes("#F7F3EA") && html.includes("After you submit") &&
    html.includes("text-decoration:underline") && html.includes("Open the portal →"),
    "after-submit muted box + underlined gold link");
}
{
  // MOCK template — minimal data: optional blocks hidden, main CTA
  // omitted even when ctaLabel/ctaUrl are provided (banner has it).
  const html = ann.announceTemplate({
    heading: "H",
    message: "M",
    ctaLabel: "SHOULD_NOT_RENDER",
    ctaUrl: "https://study.ipmcareer.com",
    template: "mock",
    mock: { name: "X", metaLine: "", windowLine: "", stats: [], tips: [], afterTitle: "", afterText: "", afterLinkLabel: "", afterLinkUrl: "" },
    recipientName: null,
  });
  check(!html.includes("SHOULD_NOT_RENDER"), "mock mode: main CTA button omitted");
  check(html.includes("#FBEFD3") && html.includes("Attempt &rarr;"), "banner still renders with just a name");
  // NOTE: #EDE4D2 now always appears in the mobile <style> block
  // (stacked-stat media query), so assert on the actual stat cells.
  check(!html.includes("Before you start") && !html.includes("After you submit") && !html.includes('class="im-stat'),
    "stat strip / tips / after-box stay hidden without their data");
}

// ── 12 · DSB trainer overhaul (2026-09) ─────────────────────────
// End-of-run reveal, review mode, Gulp re-read panel, Skip-or-Solve
// decision flow, no-re-attempts affordances.
console.log("\n[12] DSB trainers — 2026-09 overhaul");
{
  // 12a · DailyQuiz — no mid-run verdicts, neutral gold selection.
  const DailyQuiz = require(path.join(root, "components", "DailyQuiz.js")).default;
  const qz = [
    { id: 1, title: "Q one", question: "<p>What is 2 + 2?</p>", options: [{ title: "3" }, { title: "4", isCorrect: true }], explanation: "<p>Because 2 + 2 = 4.</p>" },
    { id: 2, title: "Q two", question: "<p>Pick A.</p>", options: [{ title: "A-right", isCorrect: true }, { title: "B-wrong" }], explanation: "<p><strong>Write your Explanation Here...</strong></p>" },
    { id: 3, title: "Q three", question: "<p>Pick A again.</p>", options: [{ title: "AA", isCorrect: true }, { title: "BB" }] },
  ];
  // state order: phase, questions, qi, right, picked, records, reviewInfo
  stateQueue = ["play", qz, 0, 0, null, [], null];
  let html = clean(ReactDOMServer.renderToString(React.createElement(DailyQuiz, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("answers at the end"), "quiz play: 'answers at the end' meta (no live right-count)");
  check(!html.includes("var(--c-success") && !html.includes("var(--c-danger"),
    "quiz play: NO success/danger styling anywhere mid-run");

  // picked option shows ONLY the neutral gold-tint selected state
  stateQueue = ["play", qz, 0, 0, 1, [1], null];
  html = clean(ReactDOMServer.renderToString(React.createElement(DailyQuiz, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("var(--c-brand-gold-tint)") && !html.includes("var(--c-success") && !html.includes("var(--c-danger"),
    "quiz play: selected option is gold-tint only — still no verdict colors");

  // 12b · DailyQuiz end summary — answers + explanations
  stateQueue = ["done", qz, 2, 2, null, [1, 1, 0], null];
  html = clean(ReactDOMServer.renderToString(React.createElement(DailyQuiz, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("Quiz complete") && /Today.{0,8}s score:/.test(html),
    "quiz summary: score headline renders");
  check(html.includes("Your answer") && html.includes("Correct answer"),
    "quiz summary: student's answer + correct answer marked per question");
  check(html.includes("Because 2 + 2 = 4."), "quiz summary: real explanation renders");
  check(!html.includes("Write your Explanation"), "quiz summary: placeholder explanations filtered out");
  check(html.includes("var(--c-success)") && html.includes("var(--c-danger)"),
    "quiz summary: verdict colors appear ONLY at the end");

  // 12c · DailyQuiz banked → opens in review, never play
  stateQueue = null;
  html = clean(ReactDOMServer.renderToString(React.createElement(DailyQuiz, { userData: { email: "me@x.com" }, onExit: () => {}, banked: true })));
  check(/Today.{0,8}s run · review/.test(html) && !html.includes("answers at the end"),
    "quiz banked: initial render is the read-only review, not a fresh run");
}
{
  // 12d · GulpProtocol — expanded tiered bank + collapsed re-read panel
  const gulpMod = require(path.join(root, "components", "GulpProtocol.js"));
  const GulpProtocol = gulpMod.default;
  const PASSAGES = require(path.join(root, "components", "gulpPassages.js")).default;
  const wcOf = (t) => String(t).trim().split(/\s+/).filter(Boolean).length;
  check(PASSAGES.length >= 14 && PASSAGES.every((p) => p.questions.length >= 5 && p.questions.length <= 7),
    `gulp bank: ${PASSAGES.length} passages, every one carries 5–7 questions`);
  check(PASSAGES.every((p) => ["easy", "moderate", "hard"].includes(p.tier)),
    "gulp bank: every passage carries a valid tier");
  check(PASSAGES.every((p) => Number.isInteger(p.words) && p.words > 0 && p.words === wcOf(p.text)),
    "gulp bank: every passage's words field matches its actual word count");
  const tierN = (t) => PASSAGES.filter((p) => p.tier === t).length;
  check(tierN("easy") >= 6 && tierN("moderate") >= 4 && tierN("hard") >= 4,
    `gulp bank: tier floor met (${tierN("easy")} easy / ${tierN("moderate")} moderate / ${tierN("hard")} hard)`);
  check(new Set(PASSAGES.map((p) => p.id)).size === PASSAGES.length, "gulp bank: ids unique");
  check(PASSAGES.every((p) => p.questions.every((q) => q.o.length === 4 && q.a >= 0 && q.a < 4)),
    "gulp bank: every question has 4 options and a valid answer index");
  check(PASSAGES.every((p) => p.questions.every((q) => typeof q.e === "string" && q.e.length > 10)),
    "gulp bank: EVERY question carries a non-empty explanation");

  // no-repeat rotation: deterministic, full-bank coverage per cycle
  {
    const { passageIndexForDay, cycleOrder, dayNumberFor } = gulpMod;
    const n = PASSAGES.length;
    const cycle0 = Array.from({ length: n }, (_, d) => passageIndexForDay(d, n));
    const cycle1 = Array.from({ length: n }, (_, d) => passageIndexForDay(n + d, n));
    check(new Set(cycle0).size === n && new Set(cycle1).size === n,
      "gulp rotation: a full cycle covers the whole bank with no repeats (cycles 0 and 1)");
    check(cycle0.every((v, d) => v === passageIndexForDay(d, n)),
      "gulp rotation: deterministic — same day, same passage on every call");
    check(JSON.stringify(cycleOrder(n, 0)) !== JSON.stringify(cycleOrder(n, 1)),
      "gulp rotation: consecutive cycles reshuffle the order");
    check(Number.isInteger(dayNumberFor(new Date(2026, 8, 8))) &&
      dayNumberFor(new Date(2026, 8, 8)) === dayNumberFor(new Date(2026, 8, 8, 23, 59)),
      "gulp rotation: dayNumberFor is stable across a calendar day");
    const big = 3650 + 7;
    check(passageIndexForDay(big, n) >= 0 && passageIndexForDay(big, n) < n,
      "gulp rotation: far-future day numbers stay in range");
  }

  // start card renders the tier chip for today's rotation pick
  stateQueue = null;
  {
    const html = clean(ReactDOMServer.renderToString(React.createElement(GulpProtocol, { userData: { email: "me@x.com" }, onExit: () => {} })));
    check(/Today.{0,8}s passage/.test(html) && !/>(Easy|Moderate|Hard)</.test(html),
      "gulp start: 'Today's passage' line renders WITHOUT tier chip (owner call)");
    check(html.includes("5–7 comprehension questions"),
      "gulp start: how-it-works copy reflects variable question counts");
  }

  const gp = PASSAGES[0];
  const marker = "professionalise Indian business"; // unique passage text
  // state order: phase, wpm, passage, chunks, ci, count, paused, qi,
  // picked, records, showPassage, reviewInfo, personalBest
  stateQueue = ["quiz", 350, gp, [], 0, 3, false, 0, null, [], false, null, null];
  let html = clean(ReactDOMServer.renderToString(React.createElement(GulpProtocol, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("Re-read passage"), "gulp quiz: re-read panel toggle renders above the questions");
  check(!html.includes(marker), "gulp quiz: panel starts COLLAPSED (passage text absent)");
  check(!html.includes("var(--c-success") && !html.includes("var(--c-danger"),
    "gulp quiz: no verdict styling mid-run");

  stateQueue = ["quiz", 350, gp, [], 0, 3, false, 0, null, [], true, null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(GulpProtocol, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes(marker), "gulp quiz: expanded panel shows the passage text");

  // 12e · Gulp end summary — answers + explanations, one wrong pick
  stateQueue = ["done", 350, gp, [], 0, 3, false, 4, null, [0, 1, 2, 0, 0], false, null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(GulpProtocol, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("Run complete") && html.includes("Effective rate"),
    "gulp summary: effective-rate headline + stat cards render");
  check(html.includes("Your answer") && html.includes("Correct answer"),
    "gulp summary: per-question answers marked");
  check(html.includes("seventeen-year-olds could handle a management curriculum"),
    "gulp summary: authored explanation renders");
  check(!html.includes(">Easy<") && !html.includes(">Hard<"),
    "gulp summary: NO tier chip on 'Run complete' (owner call — difficulty stays internal)");

  // 12e′ · variable question counts — a 6-question passage renders a
  // full summary (all 6 review cards) and 100% comprehension when
  // every pick matches the key.
  const gp6 = PASSAGES.find((p) => p.questions.length === 6);
  check(Boolean(gp6), "gulp bank: a 6-question passage exists for the variable-count fixture");
  if (gp6) {
    const recs6 = gp6.questions.map((qq) => qq.a);
    stateQueue = ["done", 350, gp6, [], 0, 3, false, 5, null, recs6, false, null, null];
    html = clean(ReactDOMServer.renderToString(React.createElement(GulpProtocol, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(html.includes("Question 6") && (html.match(/Question \d/g) || []).length === 6,
      "gulp summary: all 6 review cards render for a 6-question passage");
    check(html.includes("100%"),
      "gulp summary: comprehension math handles 6 questions (6/6 → 100%)");
    check((html.match(/Your answer ✓/g) || []).length === 6,
      "gulp summary: every question marks the student's correct pick");
  }
}
{
  // 12f · SkipOrSolve — two decision buttons, no option list
  const sosMod = require(path.join(root, "components", "SkipOrSolve.js"));
  const SkipOrSolve = sosMod.default;
  const SOS_BANK = require(path.join(root, "components", "sosBank.js")).default;
  const scorers = SOS_BANK.filter((x) => x.kind === "scorer");
  const traps = SOS_BANK.filter((x) => x.kind === "trap");
  check(scorers.length + traps.length === SOS_BANK.length && scorers.length >= 10 && traps.length >= 10,
    `sos bank: every item classified (${scorers.length} scorers / ${traps.length} traps)`);
  check(SOS_BANK.every((x) => typeof x.why === "string" && x.why.length > 15),
    "sos bank: every item carries a why rationale");
  check(new Set(SOS_BANK.map((x) => x.id)).size === SOS_BANK.length, "sos bank: ids unique");

  // 2026-09 expansion: 120-item bank + deterministic no-repeat rotation
  check(SOS_BANK.length >= 115, `sos bank: expanded to ${SOS_BANK.length} items (≥115)`);
  const scorerShare = scorers.length / SOS_BANK.length;
  check(scorerShare >= 0.5 && scorerShare <= 0.6,
    `sos bank: scorer share ${(scorerShare * 100).toFixed(1)}% within the 50–60% band`);
  check(SOS_BANK.every((x) => ["QA", "LR", "VA"].includes(x.section)),
    "sos bank: every item carries a valid section (QA/LR/VA)");
  const sectionN = (s) => SOS_BANK.filter((x) => x.section === s).length;
  check(sectionN("QA") >= 40 && sectionN("LR") >= 25 && sectionN("VA") >= 20,
    `sos bank: section floors met (${sectionN("QA")} QA / ${sectionN("LR")} LR / ${sectionN("VA")} VA)`);
  check(SOS_BANK.every((x) => typeof x.stem === "string" && x.stem.length > 10),
    "sos bank: every item carries a stem");
  check(scorers.every((x) => typeof x.solution === "string" && x.solution.length > 3),
    "sos bank: every scorer carries a solution one-liner");
  {
    const { deckIndicesForDay, RUN_LENGTH: per } = sosMod;
    const n = SOS_BANK.length;
    const daysPerCycle = Math.ceil(n / per);
    // determinism: same day → identical deck on every call
    check(JSON.stringify(deckIndicesForDay(5, n)) === JSON.stringify(deckIndicesForDay(5, n)),
      "sos rotation: deterministic — same day, same 10 items on every call");
    // a full cycle covers the whole bank with no repeats
    const seen = [];
    let sized = true;
    for (let d = 0; d < daysPerCycle; d++) {
      const deck = deckIndicesForDay(d, n);
      if (deck.length !== per) sized = false;
      seen.push(...deck);
    }
    check(sized, `sos rotation: every day draws exactly ${per} items`);
    check(new Set(seen).size === n && seen.length === daysPerCycle * per && seen.every((i) => i >= 0 && i < n),
      `sos rotation: a full ${daysPerCycle}-day cycle covers all ${n} items with no repeats`);
    // second cycle also clean, and reshuffled vs the first
    const seen2 = [];
    for (let d = daysPerCycle; d < 2 * daysPerCycle; d++) seen2.push(...deckIndicesForDay(d, n));
    check(new Set(seen2).size === n, "sos rotation: cycle 2 also covers the whole bank without repeats");
    check(JSON.stringify(seen) !== JSON.stringify(seen2), "sos rotation: consecutive cycles reshuffle the order");
  }

  const deck3 = SOS_BANK.slice(0, 3);
  const run0 = { i: 0, score: 0, streak: 0, best: 0, good: 0, bad: 0, timeouts: 0 };
  // state order: phase, deck, run, tleft, verdict, records, reviewInfo, personalBest
  stateQueue = ["play", deck3, run0, 8, null, [], null, null];
  let html = clean(ReactDOMServer.renderToString(React.createElement(SkipOrSolve, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check((html.match(/Skip it/g) || []).length === 1 && (html.match(/Solve it/g) || []).length === 1,
    "sos play: EXACTLY two decision buttons (Skip it / Solve it)");
  check(!html.includes(">A.<") && !html.includes(">B.<"),
    "sos play: no answer-option list renders");
  check(html.includes("would you attempt this in the exam"), "sos play: stem-only framing line");

  // verdict card after a good call
  const run1 = { i: 1, score: 1, streak: 1, best: 1, good: 1, bad: 0, timeouts: 0 };
  stateQueue = ["play", deck3, run1, 8, { v: "good", item: deck3[0], call: "solve" }, [{ id: deck3[0].id, call: "solve", v: "good" }], null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(SkipOrSolve, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("Good call · +1") && html.includes("Tap to continue"),
    "sos verdict card: 'Good call · +1' + tap-to-continue");
  check(html.includes(deck3[0].why.slice(0, 30)), "sos verdict card: the item's why line renders");

  // 12g · SoS end summary — your call vs right call + why
  const recs3 = [
    { id: deck3[0].id, call: "solve", v: deck3[0].kind === "scorer" ? "good" : "bad" },
    { id: deck3[1].id, call: "skip", v: deck3[1].kind === "trap" ? "good" : "bad" },
    { id: deck3[2].id, call: null, v: "timeout" },
  ];
  const runEnd = { i: 3, score: 1, streak: 0, best: 1, good: 1, bad: 1, timeouts: 1 };
  stateQueue = ["done", deck3, runEnd, 8, null, recs3, null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(SkipOrSolve, { userData: { email: "me@x.com" }, onExit: () => {} })));
  stateQueue = null;
  check(html.includes("Decision score"), "sos summary: score headline");
  check(html.includes("Your call") && html.includes("Right call"),
    "sos summary: per-round your-call vs right-call rows");
  check(html.includes("Best streak"), "sos summary: streak stat card");
  check(html.includes("No call (timed out)"), "sos summary: timeout round labelled");
}
{
  // 12h · DSBChallenge — banked affordances
  const DSBChallenge = require(path.join(root, "components", "DSBChallenge.js")).default;
  // state order: xp, board, myRank, todayQuiz, todayGulp, todaySos,
  // weekDi, everDi, activeTrainer, sim, simSummary (+ BadgeVault next)
  stateQueue = [null, [], null, true, true, true, true, true, null, null, null];
  let html = clean(ReactDOMServer.renderToString(React.createElement(DSBChallenge, { userData: { email: "me@x.com" } })));
  stateQueue = null;
  check(/Review today.{0,8}s runs/.test(html), "dsb all-banked: main card button reads 'Review today's runs'");
  check(!/>Start\s*</.test(html), "dsb all-banked: the bare Start affordance is gone");
  check((html.match(/Review →/g) || []).length >= 3, "dsb all-banked: every banked mission row shows Review");
  check(/Review today.{0,8}s run\s*</.test(html), "dsb all-banked: trainer cards read 'Review today's run'");
  check(/Review this week.{0,8}s run/.test(html), "dsb all-banked: Weekly DI card carries its own weekly review label");

  stateQueue = [null, [], null, false, false, false, false, true, null, null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(DSBChallenge, { userData: { email: "me@x.com" } })));
  stateQueue = null;
  check(/>Start\s*</.test(html) || html.includes("Start <"), "dsb fresh day: Start button back");
  check(!/Review today.{0,8}s runs/.test(html), "dsb fresh day: no review affordance");
  check(html.includes("Play now"), "dsb fresh day: trainer cards say Play now");
  // 2026-09 lineup: Duels retired, Weekly DI in its place
  check(html.includes("Weekly DI") && !html.includes("Duels"),
    "dsb lineup: Weekly DI card present, Duels entry point gone");
  check(html.includes("Daily RC") && html.includes("Hard reading"), "dsb lineup: Daily RC trainer card present (Dec 2026)");
  check(!/>New</.test(html), "dsb: no NEW pill once the student has ever banked a Weekly DI");

  // first-timer (everDi false) → gold NEW pill on the Weekly DI card
  stateQueue = [null, [], null, false, false, false, false, false, null, null, null];
  html = clean(ReactDOMServer.renderToString(React.createElement(DSBChallenge, { userData: { email: "me@x.com" } })));
  stateQueue = null;
  check(/>New</.test(html), "dsb: NEW pill shows for students who never banked a Weekly DI");
}
{
  // 12i · Weekly DI — bank integrity + Monday-anchored rotation
  const wdMod = require(path.join(root, "components", "WeeklyDI.js"));
  const DI_SETS = require(path.join(root, "components", "weeklyDIBank.js")).default;
  check(DI_SETS.length === 30, `weekly-di bank: ${DI_SETS.length} sets (expected 30 — 2026-10 v3, owner's PDF + two DI docs)`);
  check(new Set(DI_SETS.map((s) => s.id)).size === DI_SETS.length, "weekly-di bank: ids unique");
  check(DI_SETS.every((s) => s.questions.length >= 3 && s.questions.length <= 7), "weekly-di bank: every set carries 3-7 questions (v3 sets keep the source paper's count)");
  check(DI_SETS.every((s) => ["table", "caselet"].includes(s.kind)), "weekly-di bank: every set is table or caselet (no graphs)");
  check(DI_SETS.every((s) => typeof s.intro === "string" && s.intro.length > 20), "weekly-di bank: every set carries an intro");
  check(DI_SETS.filter((s) => s.kind === "table").every((s) => s.table && s.table.head.length >= 2 && s.table.rows.length >= 1 && s.table.rows.every((r) => r.length === s.table.head.length)),
    "weekly-di bank: table sets have consistent head/row widths");
  check(DI_SETS.every((s) => s.questions.every((q) => (q.o.length === 4 || q.o.length === 5) && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)),
    "weekly-di bank: every question has 4-5 options and a valid answer index");
  check(DI_SETS.every((s) => s.questions.every((q) => new Set(q.o.map((o) => String(o).trim())).size === q.o.length)),
    "weekly-di bank: no duplicate options inside a question");
  check(DI_SETS.every((s) => s.questions.every((q) => typeof q.e === "string" && q.e.length > 10)),
    "weekly-di bank: EVERY question carries a worked explanation");

  const { setIndexForWeek, weekNumberFor, dayNumberFor, startOfWeekISO } = wdMod;
  const n = DI_SETS.length;
  const cycle0 = Array.from({ length: n }, (_, w) => setIndexForWeek(w, n));
  const cycle1 = Array.from({ length: n }, (_, w) => setIndexForWeek(n + w, n));
  check(new Set(cycle0).size === n && new Set(cycle1).size === n,
    "weekly-di rotation: a full cycle covers the whole bank with no repeats (cycles 0 and 1)");
  check(cycle0.every((v, w) => v === setIndexForWeek(w, n)),
    "weekly-di rotation: deterministic — same week, same set on every call");
  check(JSON.stringify(cycle0) !== JSON.stringify(cycle1),
    "weekly-di rotation: consecutive cycles reshuffle the order");
  // Monday anchoring: Mon 2026-09-21 through Sun 2026-09-27 share a
  // week number; Mon 2026-09-28 starts the next one.
  const wk = (y, m, d) => weekNumberFor(new Date(y, m, d));
  check(wk(2026, 8, 21) === wk(2026, 8, 27) && wk(2026, 8, 28) === wk(2026, 8, 27) + 1,
    "weekly-di rotation: week number is Monday-anchored (21–27 Sep one week, 28 Sep next)");
  check(Number.isInteger(dayNumberFor(new Date(2026, 8, 25))),
    "weekly-di rotation: dayNumberFor returns an integer day index");
  const sow = new Date(startOfWeekISO(new Date(2026, 8, 25))); // a Friday
  check(sow.getDay() === 1 && sow.getHours() === 0,
    "weekly-di query window: startOfWeekISO lands on Monday 00:00 local");
  check(wdMod.XP_PER_RUN === 40, "weekly-di: run banks +40 XP");

  // 2026-12 · HARD bank takes over from Mon 14 Dec 2026 (owner directive)
  const HARD = require(path.join(root, "components", "weeklyDIHardBank.js")).default;
  check(HARD.length >= 8, `weekly-di hard bank: ${HARD.length} sets (>= 8)`);
  check(new Set(HARD.map((s) => s.id)).size === HARD.length, "weekly-di hard bank: ids unique");
  check(HARD.every((s) => ["Very hard", "Extreme"].includes(s.level)), "weekly-di hard bank: every set labelled Very hard / Extreme");
  check(HARD.every((s) => s.questions.length === 5), "weekly-di hard bank: five questions per set");
  check(HARD.every((s) => s.questions.every((q) => (q.type === "input" ? typeof q.ans === "string" && q.ans.length > 0 : q.o.length === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4))),
    "weekly-di hard bank: options questions have 4 options + valid key, type-in questions carry an answer");
  check(HARD.every((s) => s.questions.every((q) => typeof q.e === "string" && q.e.length > 20)), "weekly-di hard bank: every question has a worked solution");
  check(HARD.every((s) => !s.table || s.table.rows.every((r) => r.length === s.table.head.length)), "weekly-di hard bank: table rows match header width");
  const hsw = wdMod.HARD_START_WEEK;
  check(wdMod.pickSetForWeek(hsw - 1) === DI_SETS[setIndexForWeek(hsw - 1, DI_SETS.length)], "weekly-di: weeks before 14 Dec 2026 keep the original rotation");
  check(wdMod.pickSetForWeek(hsw) === HARD[0] && wdMod.pickSetForWeek(hsw + 1) === HARD[1], "weekly-di: from 14 Dec 2026 the hard bank runs in order");
  check(wk(2026, 11, 14) === hsw && wk(2026, 11, 13) === hsw - 1, "weekly-di: hard bank starts Monday 14 Dec 2026");
  check(wdMod.isRightAnswer({ type: "input", ans: "42" }, " 42 ") && !wdMod.isRightAnswer({ type: "input", ans: "42" }, "") && wdMod.isRightAnswer({ o: ["a", "b"], a: 1 }, 1),
    "weekly-di: type-in answers are trimmed and compared; options compare by index");
}
{
  // 12j · Daily RC (Dec 2026) — bank integrity + daily rotation
  const rcMod = require(path.join(root, "components", "DailyRCTrainer.js"));
  const RC = require(path.join(root, "components", "dailyRCBank.js")).default;
  check(RC.length >= 28, `daily-rc bank: ${RC.length} passages (>= 28)`);
  check(new Set(RC.map((p) => p.id)).size === RC.length, "daily-rc bank: ids unique");
  check(RC.every((p) => Array.isArray(p.paras) && p.paras.length >= 3 && p.paras.join(" ").split(/\s+/).length >= 500), "daily-rc bank: every passage has >= 3 paragraphs and >= 500 words");
  check(RC.every((p) => p.questions.length === 5 && p.questions.every((q) => q.o.length === 4 && Number.isInteger(q.a) && q.a >= 0 && q.a < 4 && q.e.length > 20)),
    "daily-rc bank: five questions each, 4 options, valid key, explanation");
  check(RC.every((p) => p.questions.every((q) => !/[Oo]ptions? \d/.test(q.e))), "daily-rc bank: explanations name options by letter (A-D), never by number");
  for (let k = 0; k < 4; k++) {
    const share = RC.flatMap((p) => p.questions).filter((q) => q.a === k).length / (RC.length * 5);
    check(share >= 0.15 && share <= 0.35, `daily-rc bank: answer ${"ABCD"[k]} is ${Math.round(share * 100)}% of keys (no letter dominates)`);
  }
  const n = RC.length;
  const d0 = rcMod.rcDayNumber(new Date(2026, 11, 13));
  check(rcMod.rcIndexForDay(d0, n) === 0 && rcMod.rcIndexForDay(d0 + 1, n) === 1, "daily-rc rotation: 13 Dec 2026 is passage 1, next day passage 2");
  check(rcMod.rcIndexForDay(d0 + n, n) === 0 && rcMod.rcIndexForDay(d0 - 1, n) === n - 1, "daily-rc rotation: wraps safely in both directions");
  check(new Date(rcMod.startOfTodayISO(new Date(2026, 11, 13, 15))).getHours() === 0, "daily-rc: today window starts at local midnight");

  // Render every phase under a frozen clock (Tue 15 Dec 2026, inside the hard-DI era)
  const RealDate = Date;
  global.Date = class extends RealDate {
    constructor(...args) {
      if (args.length) super(...args);
      else super(2026, 11, 15, 10, 0, 0);
    }
    static now() {
      return new RealDate(2026, 11, 15, 10, 0, 0).getTime();
    }
  };
  try {
    const DailyRCTrainer = rcMod.default;
    const todayRc = RC[rcMod.rcIndexForDay(rcMod.rcDayNumber(new Date()), RC.length)];
    // state order: phase, picked, banked, elapsed
    stateQueue = ["intro", {}, null, 0];
    let h = clean(ReactDOMServer.renderToString(React.createElement(DailyRCTrainer, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes(todayRc.title) && h.includes("Start today") && h.includes("+30 XP"), "daily-rc intro: today's title, start button and +30 XP");
    stateQueue = ["run", { 0: 1 }, null, 0];
    h = clean(ReactDOMServer.renderToString(React.createElement(DailyRCTrainer, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes(todayRc.paras[0].slice(0, 40)) && h.includes("1/5 answered") && h.includes("Submit all 5"), "daily-rc run: passage, progress and submit render");
    const picks = {};
    todayRc.questions.forEach((q, i) => (picks[i] = q.a));
    stateQueue = ["done", picks, { score: 5 }, 300];
    h = clean(ReactDOMServer.renderToString(React.createElement(DailyRCTrainer, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes("5/5") && h.includes("Correct answer") && h.includes("finished in 5m 0s"), "daily-rc done: score, review and time render");

    const WeeklyDI = require(path.join(root, "components", "WeeklyDI.js")).default;
    const hs = require(path.join(root, "components", "WeeklyDI.js")).pickSetForWeek(require(path.join(root, "components", "WeeklyDI.js")).weekNumberFor());
    check(hs.level === "Very hard" || hs.level === "Extreme", "weekly-di (15 Dec 2026): the week's set comes from the hard bank");
    stateQueue = ["intro", {}, null, 0];
    h = clean(ReactDOMServer.renderToString(React.createElement(WeeklyDI, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes(hs.level) && h.includes("Aim to finish in about"), "weekly-di intro: difficulty label and time hint shown");
    stateQueue = ["run", { 1: "42" }, null, 0];
    h = clean(ReactDOMServer.renderToString(React.createElement(WeeklyDI, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes("Type your answer") && h.includes("Submit all 5") && (!hs.table || h.includes(hs.table.head[1])), "weekly-di run: type-in box, table and submit render");
    const wp = {};
    hs.questions.forEach((q, i) => (wp[i] = q.type === "input" ? q.ans : q.a));
    stateQueue = ["done", wp, { score: 5 }, 900];
    h = clean(ReactDOMServer.renderToString(React.createElement(WeeklyDI, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes("5/5") && h.includes("Correct answer"), "weekly-di done: hard set scores 5/5 when every key is entered");
    check(h.includes("Practice archive: 30 earlier sets"), "weekly-di: review screen links to the practice archive");
    const OLD_DI = require(path.join(root, "components", "weeklyDIBank.js")).default;
    // state order: phase, picked, banked, elapsed, archive
    stateQueue = ["intro", {}, null, 0, true, null, {}, false];
    h = clean(ReactDOMServer.renderToString(React.createElement(WeeklyDI, { userData: { email: "me@x.com" }, onExit: () => {} })));
    stateQueue = null;
    check(h.includes("Earlier DI sets") && (h.match(/ Qs</g) || []).length === OLD_DI.length && h.includes("no XP"), "weekly-di archive: list of the 30 earlier sets renders");
    const PA = require(path.join(root, "components", "DIPracticeArchive.js")).default;
    const ap = {}; OLD_DI[0].questions.forEach((q, i) => (ap[i] = q.a));
    stateQueue = [OLD_DI[0].id, ap, true];
    h = clean(ReactDOMServer.renderToString(React.createElement(PA, { onBack: () => {} })));
    stateQueue = null;
    check(h.includes("Practice · not saved") && h.includes(`${OLD_DI[0].questions.length}/${OLD_DI[0].questions.length}`) && h.includes("Try again"), "practice archive: checked set shows full score and Try again");
  } finally {
    global.Date = RealDate;
  }
}

// ── 13 · Language toggle (2026-09) — EN default, Hinglish opt-in ──
// Owner decision: default render (no stored lang) is ENGLISH; the
// हिं/EN pill flips every wrapped string portal-wide via t(hi, en).
console.log("\n[13] language toggle — English default, Hinglish opt-in");
{
  // 13a · pure helpers of the REAL lib (no window here → "en")
  const langLib = realLang();
  check(langLib.getLang() === "en", "lang lib: getLang() defaults to 'en' with no stored preference");
  check(
    langLib.pick("hi", "Aaj", "Today") === "Aaj" && langLib.pick("en", "Aaj", "Today") === "Today",
    "lang lib: pick(lang, hi, en) pure helper picks by lang"
  );

  // 13b · the segmented pill — two segments, EN active by default
  const LanguageToggle = require(path.join(root, "components", "LanguageToggle.js")).default;
  const pill = clean(ReactDOMServer.renderToString(React.createElement(LanguageToggle)));
  check(pill.includes("हिं") && pill.includes(">EN<"), "pill: both हिं and EN segments render");
  check(/aria-pressed="true"[^>]*>EN</.test(pill), "pill: EN segment is active by default");
  check(/aria-pressed="false"[^>]*>हिं</.test(pill), "pill: हिं segment is inactive by default");
  check(pill.includes("var(--c-accent-grad)"), "pill: active segment uses the portal accent gradient");

  // 13c · placement — every chrome file that renders <ThemeToggle />
  // renders <LanguageToggle /> right beside it.
  const chromeFiles = [
    "layouts/DefaultLayout.js",
    "pages/test/components/HeaderMock.js",
    "pages/mock/components/HeaderMock.js",
    "pages/test/result/[uid].js",
    "pages/test/analytics/[uid].js",
    "pages/mock/result/[uid].js",
    "pages/mock/analytics/[uid].js",
  ];
  const missingPill = chromeFiles.filter((f) => {
    const s = fs.readFileSync(path.join(root, f), "utf8");
    // 2026-09: header spots render the toggles inline (fixed-position pills
    // floated over "Back to dashboard" — the overlap bug), so accept both forms.
    return !/<ThemeToggle( inline)? \/>\s*\n\s*<LanguageToggle( inline)? \/>/.test(s);
  });
  check(
    missingPill.length === 0,
    "pill: sits beside ThemeToggle in all 7 chrome spots" +
      (missingPill.length ? ` (missing: ${missingPill.join(", ")})` : "")
  );

  // 13d · Dashboard default render (no stored lang) is ENGLISH
  const Dashboard = require(path.join(root, "components", "Dashboard.js")).default;
  const dashUser = { email: "me@x.com", user_metadata: { full_name: "Rishita S" } };
  const today3Fix = { quizDone: false, redosLeft: 12, redosDone: false, attack: null, attackCh: null };
  const cardBitsFix = { resume: "Profit and Loss (Moderate)", resumeUuid: "u1", pyqDone: 0, pyqTotal: 0 };
  const nextMockFix = { mode: "live", title: "Hash IPMAT Mock 1", endsAt: null, config: {} };
  // state order: isNull, loading, classes, isAdmin, results, nextMock,
  // nowTick, plays, conceptPlays, dailySubs, weeklyRank, today3,
  // cardBits, xpBits, admitStart, ringOn, opening
  const dashQueue = () => [
    false, false, [], false, [], nextMockFix, new Date(), [], [], [], null,
    today3Fix, cardBitsFix, null, null, false, false,
  ];
  stateQueue = dashQueue();
  let html = clean(ReactDOMServer.renderToString(React.createElement(Dashboard, { userData: dashUser })));
  stateQueue = null;
  check(/Today.{0,8}s plan, thought through/.test(html), "dashboard EN: plan card reads 'Today's plan, thought through'");
  check(html.includes("Skip one and it comes back tomorrow"), "dashboard EN: sub-line (humanized Sep 2026: 'these are suggestions, not orders…')");
  check(html.includes("Finish Profit and Loss (Moderate)"), "dashboard EN: resume step reads 'Finish …'");
  check(html.includes("Mock window is open"), "dashboard EN: mock banner reads 'Mock window is open'");
  check(html.includes("keep the streak going"), "dashboard EN: footer (humanized Sep 2026: 'Come back tomorrow and keep the streak going')");
  check(html.includes("See the full week"), "dashboard EN: week link reads 'See the full week'");
  check(html.includes("No class today"), "dashboard EN: empty classes card is English");
  check(
    !html.includes("Aaj ke liye socha hai") && !html.includes("Mock window khula hai") &&
      !html.includes("poora karo") && !html.includes("zinda rakhna"),
    "dashboard EN: NO Hinglish leaks in the default render"
  );

  // 13e · with lang="hi" the Hinglish renders (forced through the
  // same t(hi, en) pairs the pill drives on the client)
  forcedLang = "hi";
  stateQueue = dashQueue();
  html = clean(ReactDOMServer.renderToString(React.createElement(Dashboard, { userData: dashUser })));
  stateQueue = null;
  forcedLang = null;
  check(html.includes("Aaj ke liye socha hai"), "dashboard HI: plan card reads 'Aaj ke liye socha hai'");
  check(html.includes("Mock window khula hai"), "dashboard HI: mock banner reads 'Mock window khula hai'");
  check(html.includes("Pura hafta dekho"), "dashboard HI: week link reads 'Pura hafta dekho'");
  check(html.includes("Profit and Loss (Moderate) poora karo"), "dashboard HI: resume step reads '… poora karo'");
  check(!/Today.{0,8}s plan, thought through/.test(html), "dashboard HI: English plan title is gone");
}

// ── 11 · /api/announce handler — batches audience (async) ───────
// Fixture-backed service client (dynamicSupabase swap) + recorded
// transporter: validates the batchIds gate and that recipients
// resolve from batch_admits rows for 2 batches with case-insensitive
// de-dupe. nodemailer stays stubbed — nothing can actually send.
// ── 14b · Locked-mock section times = time IN the section (2026-11-01) ──
console.log("\n[14b] playTiming: locked sections show the full time spent in them");
{
  const { computePlayTimes } = require(path.join(root, "lib", "playTiming.js"));
  const secOf = new Map([["1", "A"], ["2", "A"], ["3", "B"], ["4", "C"]]);
  const sections = [{ id: "A", time: 1800 }, { id: "B", time: 2700 }, { id: "C", time: 3600 }];
  const report = [{ id: 1, at: 300 }, { id: 2, at: 600 }, { id: 3, at: 540 }, { id: 4, at: 1020 }];
  const a = computePlayTimes({ report, sectionOfQ: secOf, sections, locked: true, durationSec: null, timeoutSec: 8100 });
  check(a.secTimes.get("A") === 1800 && a.secTimes.get("B") === 2700 && a.secTimes.get("C") === 1020 && a.totalSec === 5520,
    "no duration: earlier sections full (30m/45m), last = last answer (17m), total 92m (Shardul case)");
  const b = computePlayTimes({ report, sectionOfQ: secOf, sections, locked: true, durationSec: 6000, timeoutSec: 8100 });
  check(b.secTimes.get("A") === 1800 && b.secTimes.get("B") === 2700 && b.secTimes.get("C") === 1500,
    "with duration: sections fill in order up to their limits (30m/45m/25m)");
  const c = computePlayTimes({ report, sectionOfQ: secOf, sections, locked: false, durationSec: 6000, timeoutSec: 8100 });
  check(c.secTimes.get("A") < 1800, "unlocked mocks keep per-answer section times");
  // 2026-11-11: section order changed after plays (IIM B Mock 10+ QADI first)
  const reord = [{ id: "C", time: 3600, subject: 90 }, { id: "B", time: 2700, subject: 92 }, { id: "A", time: 1800, subject: 91 }];
  const hist = [{ until: "2026-11-11T18:00:00Z", subjects: [91, 92, 90] }];
  const d = computePlayTimes({ report, sectionOfQ: secOf, sections: reord, locked: true, durationSec: 6000, timeoutSec: 8100, orderHistory: hist, playAt: "2026-11-01T10:00:00Z" });
  check(d.secTimes.get("A") === 1800 && d.secTimes.get("B") === 2700 && d.secTimes.get("C") === 1500,
    "old play after a reorder: section_order_history keeps VA 30m / LR 45m / QADI 25m");
  const tsRep = [{ id: 4, at: 300, ts: 300 }, { id: 3, at: 200, ts: 3800 }, { id: 1, at: 100, ts: 6400 }];
  const e = computePlayTimes({ report: tsRep, sectionOfQ: secOf, sections: reord, locked: true, durationSec: 7000, timeoutSec: 8100, orderHistory: hist, playAt: "2026-11-12T10:00:00Z" });
  check(e.secTimes.get("C") === 3600 && e.secTimes.get("B") === 2700 && e.secTimes.get("A") === 700,
    "new play (QADI → LR → VA): order from answer times, VA gets the remaining 700s");
}

// ── 15 · Exam-style mock screen (components/ExamPlayer.js, Nov 2026) ──
console.log("\n[15] ExamPlayer — exam-style mock screen");
{
  const ExamPlayer = require(path.join(root, "components", "ExamPlayer.js")).default;
  const qs = [
    { id: 11, type: "options", question: "<p>Long passage paragraph one. " + "x".repeat(400) + "</p><p>Paragraph two " + "y".repeat(400) + "</p><p>Which of the following is true?</p>", options: [{ title: "Alpha" }, { title: "Beta" }, { title: "Gamma" }, { title: "Delta" }] },
    { id: 12, type: "options", question: "<p>2 + 2 = ?</p>", options: [{ title: "3" }, { title: "4" }, { title: "5" }, { title: "6" }] },
    { id: 21, type: "input", question: "<p>Type 7</p>", options: { answer: "7" } },
  ];
  const organized = [{ title: "VA", child: [{ id: 11, index: 1 }, { id: 12, index: 2 }] }, { title: "QA", child: [{ id: 21, index: 3 }] }];
  const base = {
    testTitle: "Pilot Mock", cfg: { switch_section: false, timeout: "3600", calculator_allowed: true },
    organized, questions: qs, subjectSections: [{ pos: 3, neg: -1, time: 1800 }, { pos: 3, neg: 0, time: 1800 }],
    currentSection: 0, setCurrentSection: () => {}, currentQ: 0, setCurrentQ: () => {},
    answered: [{ id: 12, value: "2" }], miscData: [{ id: 11, status: "pending" }, { id: 12, status: "review" }],
    addMiscItem: () => {}, recordAnswer: () => {}, clearResponse: () => {},
    remaining: 1500, onStart: () => {}, onSubmit: () => {}, userDetails: { user_metadata: { full_name: "Rishita Gupta" } },
    gender: null, onSetGender: () => {}, draft: null, onResume: () => {}, onDiscardDraft: () => {}, onTabSwitch: () => {}, tabSwitches: 0,
  };
  let h = clean(ReactDOMServer.renderToString(React.createElement(ExamPlayer, { ...base, gamestate: 0 })));
  check(h.includes("Pilot Mock") && h.includes("Start Mock") && /\+3/.test(h) && h.includes("This answer IS counted"),
    "instructions page: title, marks table and palette key render");
  check(h.includes("Your exam-screen picture") && h.includes("Female") && h.includes("Male"),
    "instructions page asks for the exam-screen picture when gender is unknown");
  check(!h.includes("\u2014") && !h.includes("—"), "no em dashes on the instructions page");
  h = clean(ReactDOMServer.renderToString(React.createElement(ExamPlayer, { ...base, gamestate: 1, gender: "female" })));
  check(h.includes("Time Left: 25:00") && h.includes("Question 1 of 2") && h.includes("Save &amp; Next") && h.includes("Mark for Review &amp; Next"),
    "exam screen: timer, question counter and exam buttons");
  check(h.includes("xp-left") && h.includes("xp-right"), "long passage opens split (passage left, question right)");
  check(/xp-st xp-na[^"]*"[^>]*>1</.test(h) && /xp-st xp-am[^"]*"[^>]*>2</.test(h), "palette: Q1 visited-not-answered (red), Q2 answered and marked (purple + tick)");
  check(h.includes("Calculator") && h.includes("Question Paper") && h.includes("Submit Mock"), "top bar + submit present");
  check(!h.includes("—"), "no em dashes on the exam screen");
  h = clean(ReactDOMServer.renderToString(React.createElement(ExamPlayer, { ...base, gamestate: 1, gender: "male", currentQ: 2, currentSection: 1 })));
  check(h.includes("xp-sa") && h.includes("Backspace") && h.includes("Question 1 of 1"), "type-in question shows the keypad");
  check(/\.xp-sa\{[^}]*background:#fff[^}]*color:#111/.test(h), "type-in answer box: dark text on white (owner: typed digits were hard to see)");
  // Nov 12 2026: short DI stems with a graph open split (graph left, question right)
  const diQs = qs.map((x) => (x.id === 12 ? { ...x, question: '<p>Study the bar graphs.</p><p><img src="https://x.invalid/fig1.png"/></p><p>How many runs in Match 6?</p>' } : x));
  h = clean(ReactDOMServer.renderToString(React.createElement(ExamPlayer, { ...base, questions: diQs, gamestate: 1, gender: "male", currentQ: 1 })));
  check(/class="xp-pane xp-left"/.test(h) && h.includes("fig1.png"), "short graph (DI) question opens split: graph left, question right");
  h = clean(ReactDOMServer.renderToString(React.createElement(ExamPlayer, { ...base, gamestate: 1, gender: "male", currentQ: 1 })));
  check(!/class="xp-pane xp-left"/.test(h), "short text-only question stays full width");
}

(async () => {
  console.log("\n[11] pages/api/announce.js — batches audience (handler)");
  // Fake env so getServiceClient() constructs the stub client. These
  // are test literals, NOT real credentials.
  process.env.NEXT_PUBLIC_SUPABASE_URL = "http://supabase.invalid";
  process.env.SUPABASE_SERVICE_KEY = "test-service-key";

  function fixtureSupabase(tables, users) {
    return {
      auth: {
        admin: {
          listUsers: async ({ page }) => ({
            data: { users: page === 1 ? users : [] },
            error: null,
          }),
        },
      },
      from(name) {
        let rows = (tables[name] || []).slice();
        const q = {
          select: () => q,
          order: () => q,
          eq: (col, val) => { rows = rows.filter((r) => r[col] === val); return q; },
          in: (col, vals) => { rows = rows.filter((r) => vals.includes(r[col])); return q; },
          range: (a, b) => { rows = rows.slice(a, b + 1); return q; },
          then: (resolve) => resolve({ data: rows, error: null }),
        };
        return q;
      },
    };
  }
  const users11 = [
    { email: "A@x.com", user_metadata: { full_name: "Aman Verma" } },
    { email: "b@x.com", user_metadata: { full_name: "Bela Rao" } },
    { email: "d@x.com", user_metadata: { full_name: "Dev" } },
  ];
  const tables11 = {
    batches: [
      { id: 53, title: "Lt- 2 Batch", status: "live", is_deleted: false },
      { id: 54, title: "Pioneers Batch", status: "live", is_deleted: false },
      { id: 20, title: "LT-1 & 2", status: "expired", is_deleted: false },
      { id: 1, title: "FAB 40 Batch", status: "expired", is_deleted: true },
    ],
    // batch 53 ∩ 54 share one student with a case-different email —
    // the distinct-recipient rule must collapse A@X.com / a@x.com.
    batch_admits: [
      { batch_id: 53, student_id: "A@X.com" },
      { batch_id: 53, student_id: "b@x.com" },
      { batch_id: 54, student_id: "a@x.com" },
      { batch_id: 54, student_id: "c@x.com" },
      { batch_id: 20, student_id: "z@x.com" },
    ],
  };
  dynamicSupabase = fixtureSupabase(tables11, users11);
  const handler = ann.default;
  const mkRes = () => {
    const r = { statusCode: 0, body: null };
    r.status = (c) => { r.statusCode = c; return r; };
    r.json = (b) => { r.body = b; return r; };
    return r;
  };

  {
    // list=batches → sorted active-first then title, deleted hidden
    const res = mkRes();
    await handler({ method: "GET", query: { list: "batches" } }, res);
    const bl = (res.body && res.body.batches) || [];
    check(res.statusCode === 200 && bl.length === 3, "?list=batches → 200 with the 3 non-deleted batches");
    check(bl[0].title === "Lt- 2 Batch" && bl[1].title === "Pioneers Batch" && bl[2].title === "LT-1 & 2",
      "list sorted active-first, then title (expired batch last)");
    check(bl[0].active === true && bl[2].active === false,
      "each row carries {id,title,active}");
  }
  {
    // count mode for 2 batches → distinct emails (4 rows, 3 students)
    const res = mkRes();
    await handler({ method: "GET", query: { audience: "batches", batchIds: "53,54" } }, res);
    check(res.statusCode === 200 && res.body && res.body.total === 3,
      "count for batches 53+54 = 3 (case-insensitive de-dupe across batches)");
  }
  {
    // count mode with no ids → 400
    const res = mkRes();
    await handler({ method: "GET", query: { audience: "batches", batchIds: "" } }, res);
    check(res.statusCode === 400, "GET count without batchIds → 400");
  }
  {
    // POST with EMPTY batchIds → 400, nothing sent
    sentMails.length = 0;
    const res = mkRes();
    await handler(
      { method: "POST", query: {}, body: { subject: "S", message: "M", audience: "batches", batchIds: [] } },
      res
    );
    check(res.statusCode === 400, "POST audience=batches with empty batchIds → 400");
    check(sentMails.length === 0, "…and no mail left the (stubbed) transporter");
  }
  {
    // POST with non-int ids → 400
    const res = mkRes();
    await handler(
      { method: "POST", query: {}, body: { subject: "S", message: "M", audience: "batches", batchIds: ["53; DROP"] } },
      res
    );
    check(res.statusCode === 400, "POST with non-integer batchIds → 400");
  }
  {
    // POST real send to batches 53+54 → 3 personalized mails
    sentMails.length = 0;
    const res = mkRes();
    await handler(
      {
        method: "POST",
        query: {},
        body: { subject: "S", message: "Hi {{name}}, hello.", audience: "batches", batchIds: [53, 54] },
      },
      res
    );
    check(res.statusCode === 200 && res.body && res.body.sent === 3 && res.body.total === 3,
      "POST batches send → {sent:3, total:3}");
    const tos = sentMails.map((m) => m.to).sort();
    check(tos.join(",") === "a@x.com,b@x.com,c@x.com",
      "recipients are the distinct lowercased batch_admits emails of BOTH batches");
    const toAman = sentMails.find((m) => m.to === "a@x.com");
    check(Boolean(toAman) && toAman.html.includes("Hi Aman, hello."),
      "names resolve from the auth user map ({{name}} → Aman)");
    const toC = sentMails.find((m) => m.to === "c@x.com");
    check(Boolean(toC) && !toC.html.includes("{{name}}") && toC.html.includes("Hi, hello."),
      "no-name recipient gets the token stripped cleanly");
  }
  {
    // legacy audiences untouched: audience=batch still counts
    // enrollments rows (fixture: none) without erroring
    const res = mkRes();
    dynamicSupabase = fixtureSupabase({ ...tables11, enrollments: [{ email: "e@x.com" }] }, users11);
    await handler({ method: "GET", query: { audience: "batch" } }, res);
    check(res.statusCode === 200 && res.body && res.body.total === 1,
      "legacy audience=batch count still reads enrollments (unchanged)");
  }
  dynamicSupabase = supabaseStub;

  {
    // 12k · Bell + My Forms + Forms Tracker + forms robot (Dec 15 2026)
    const fsMod = require(path.join(root, "lib", "formsSync.js"));
    const page = '<h2 id="all-deadlines">x</h2><table><tbody>' +
      '<tr data-end="2027-02-20T23:59:59+05:30"><td data-l="Institute"><b>IIM Kozhikode</b><span>BMS</span></td><td data-l="Exam">IIMK BMS Aptitude Test</td><td data-l="Last date">20th Feb 2027</td><td data-l="Status"><em class="ipm-st-open">Open now</em></td><td data-l="Link"><a href="https://a.example/apply?x=1&amp;y=2">Apply &rarr;</a></td></tr>' +
      '<tr data-end=""><td data-l="Institute"><b>Masters&#x27; Union</b><span>UG</span></td><td data-l="Exam">MU test</td><td data-l="Last date">To be announced</td><td data-l="Status"><em>Opening soon</em></td><td data-l="Link"><a href="https://b.example/">Apply</a></td></tr>' +
      '</tbody></table>';
    const rows = fsMod.parseFormsPage(page);
    check(rows.length === 2 && rows[0].key === "iim-kozhikode" && rows[0].tier === "main" && rows[1].tier === "more", "forms robot: parses the AIR 1 master table, IIMs are 'main'");
    check(rows[0].apply_url === "https://a.example/apply?x=1&y=2" && rows[1].institute === "Masters' Union" && rows[1].key === "masters-union", "forms robot: decodes &amp; / &#x27; in names and links");
    check(rows[0].deadline_at === "2027-02-20T18:29:59.000Z" && rows[1].deadline_at === null, "forms robot: data-end becomes the deadline (blank = none)");
    check(fsMod.parseFormsPage("<html>changed</html>").length === 0, "forms robot: unknown layout parses to nothing (robot then refuses to sync)");
    check(fsMod.daysLeftIST("2026-12-18T23:59:59+05:30", Date.parse("2026-12-15T23:30:00+05:30")) === 3 && fsMod.daysLeftIST("2026-12-18T23:59:59+05:30", Date.parse("2026-12-18T09:00:00+05:30")) === 0, "forms robot: days-left counts IST calendar days");

    const nMod = require(path.join(root, "lib", "notify.js"));
    const rem = { email: null, form_key: "iim-indore", exclude_statuses: ["filled", "not_applying"] };
    check(nMod.isVisible(rem, "a@x.com", {}) && nMod.isVisible(rem, "a@x.com", { "iim-indore": "applying" }) && !nMod.isVisible(rem, "a@x.com", { "iim-indore": "filled" }) && !nMod.isVisible(rem, "a@x.com", { "iim-indore": "not_applying" }),
      "bell: form reminders skip students who marked the form filled / not applying");
    check(nMod.isVisible({ email: "A@x.com" }, "a@x.com", {}) && !nMod.isVisible({ email: "b@x.com" }, "a@x.com", {}), "bell: personal notifications reach only their student");

    const forms = [
      { key: "iim-kozhikode", institute: "IIM Kozhikode", program: "BMS", exam: "IIMK BMS Aptitude Test", last_date: "20th Feb 2027", deadline_at: "2027-02-20T18:29:59.000Z", status: "Open now", apply_url: "https://a.example", tier: "main", sort: 0 },
      { key: "iim-indore", institute: "IIM Indore", program: "IPM", exam: "IPMAT Indore 2027", last_date: "To be announced", deadline_at: null, status: "Opening soon", apply_url: "https://b.example", tier: "main", sort: 1 },
      { key: "ashoka-university", institute: "Ashoka University", program: "UG", exam: "AAA", last_date: "20th Jan 2027", deadline_at: null, status: "Open now", apply_url: "https://c.example", tier: "more", sort: 2 },
    ];
    const MyForms = require(path.join(root, "components", "MyForms.js")).default;
    // state order: forms, mine, synced, tab, error, appNo
    stateQueue = [forms, { "iim-kozhikode": { status: "filled", app_no: "K123" } }, "2026-12-15T06:00:00Z", "main", "", { "iim-kozhikode": "K123" }];
    let h = clean(ReactDOMServer.renderToString(React.createElement(MyForms)));
    stateQueue = null;
    check(h.includes("My Forms") && h.includes("IIM Kozhikode") && h.includes("IIM Indore") && !h.includes("Ashoka University"), "my forms: IPM tab lists the main forms only");
    check(h.includes("Open now") && h.includes("Opening soon") && h.includes("Apply") && h.includes("Official page") && h.includes("K123"), "my forms: status pills, Apply / Official page buttons and the saved application no.");
    check(h.indexOf("IIM Kozhikode") < h.indexOf("IIM Indore"), "my forms: open forms are listed first");
    stateQueue = [forms, {}, null, "more", "", {}];
    h = clean(ReactDOMServer.renderToString(React.createElement(MyForms)));
    stateQueue = null;
    check(h.includes("Ashoka University") && !h.includes("IIM Indore"), "my forms: More colleges tab");
    const pastForm = { key: "masters-union", institute: "Masters' Union", program: "UG", exam: "MU test", last_date: "15th Dec 2026", deadline_at: "2020-12-15T18:29:59.000Z", status: "Open now", apply_url: "https://d.example", tier: "more", sort: 3 };
    stateQueue = [[pastForm], {}, null, "more", "", {}];
    h = clean(ReactDOMServer.renderToString(React.createElement(MyForms)));
    stateQueue = null;
    check(h.includes("Last date passed") && !h.includes("Open now") && h.includes("Official page"), "my forms: a passed last date never shows as Open now");

    const FormsTracker = require(path.join(root, "components", "FormsTracker.js")).default;
    const data = { forms: forms.map((f) => ({ ...f, synced_at: "2026-12-15T06:00:00Z", counts: { filled: 4, applying: 2, not_applying: 1, unmarked: 93 } })), audience: 100, subscribers: 7, recent: [{ id: 1, created_at: "2026-12-15T06:00:00Z", title: "IIM Kozhikode form is open" }] };
    const studentRows = [{ email: "s@x.com", name: "Stu", phone: "9999999999", city: "Kanpur", target_year: 2027, status: "filled", app_no: "K1" }];
    // state order: data, year, msg, busy, sel, rows, rowFilter, upd
    stateQueue = [data, "", "", "", "iim-kozhikode", studentRows, "all", { title: "", body: "", url: "" }];
    h = clean(ReactDOMServer.renderToString(React.createElement(FormsTracker)));
    stateQueue = null;
    check(h.includes("Forms Tracker") && h.includes("100 students") && h.includes("7 device(s)"), "forms tracker: audience and alert-device counts");
    check(h.includes("Remind") && h.includes("Excel") && h.includes("Send to bell + phones") && h.includes("Sync now"), "forms tracker: remind / Excel / send / sync controls");
    check(h.includes("9999999999") && h.includes("Kanpur") && h.includes("K1"), "forms tracker: student list shows phone, city and application no.");

    const Bell = require(path.join(root, "components", "NotificationBell.js")).default;
    const items = [{ id: 9, created_at: new Date(Date.now() - 2 * 3600e3).toISOString(), title: "IIM Kozhikode form is open", body: "Apply now", slug: "myforms", url: null, kind: "form_open", unread: true }];
    // state order: open, items, unread, perm, pushMsg, busy
    stateQueue = [true, items, 1, "default", "", false];
    h = clean(ReactDOMServer.renderToString(React.createElement(Bell)));
    stateQueue = null;
    check(h.includes("IIM Kozhikode form is open") && h.includes("2 h ago") && h.includes("Open My Forms") && />1</.test(h), "bell: unread count, item and My Forms link render");
  }

  console.log(failed === 0 ? "\nSSR checks green." : `\n${failed} failure(s).`);
  process.exit(failed > 0 ? 1 : 0);
})();
