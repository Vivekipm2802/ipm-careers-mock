// ============================================================
// DSB Challenge — Phase A (XP + missions + weekly arena)
// The DSB Challenge game layer, merged into the portal as the
// single engagement system. XP is DERIVED from existing activity
// tables (mock_plays / plays / daily_rc_submissions) via RPCs —
// no new writes, cheat-proof, and retroactive: students get their
// historical XP the moment this ships.
// 2026-09: Duels retired (57 lifetime runs vs 600+ for the other
// trainers) and replaced by Weekly DI — one data-interpretation
// set per week, resets Monday. Duels.js stays in the repo but has
// no entry point.
// ============================================================

import { supabase } from "@/utils/supabaseClient";
import { useEffect, useMemo, useState } from "react";
import { useNMNContext } from "./NMNContext";
import { Flame, Target, BarChart3, Skull, Zap, ArrowRight, BookOpen } from "lucide-react";
import SkipOrSolve from "./SkipOrSolve";
import SuddenDeath from "./SuddenDeath";
import GulpProtocol from "./GulpProtocol";
import WeeklyDI, { startOfWeekISO } from "./WeeklyDI";
import DailyRCTrainer from "./DailyRCTrainer";
import DailyQuiz from "./DailyQuiz";
import BadgeVault from "./BadgeVault";
import PortalTour, { useFirstVisitTour } from "./PortalTour";
import PageHeader from "./PageHeader";
import { useLang } from "@/lib/lang";

// Tour copy follows the language toggle — built with t(hi, en) at render.
const DSB_TOUR_STEPS = (t) => [
  {
    target: "[data-tour='dsb-missions']",
    title: t("Aaj ke missions", "Today's missions"),
    desc: t(
      "Teen chhote kaam, roz reset hote hain. Sim Room se teeno back to back karo.",
      "Three small tasks that reset daily. Do all three back to back from the Sim Room."
    ),
  },
  {
    target: "[data-tour='dsb-trainers']",
    title: "Skill trainers",
    desc: t(
      "Har trainer ek exam skill banata hai: speed, accuracy ya judgement.",
      "Each trainer builds one exam skill: speed, accuracy or judgement."
    ),
  },
  {
    target: "[data-tour='dsb-arena']",
    title: t("Vault aur arena", "Vault and arena"),
    desc: t(
      "Badges kamao, aur dekho is hafte all-India mein kaun aage hai.",
      "Earn badges, and see who's ahead across India this week."
    ),
  },
];

// Cumulative XP thresholds; index = level - 1
const LEVELS = [0, 300, 800, 1500, 2400, 3500, 5000, 7000, 9500, 12500];
const LEVEL_NAMES = [
  "Rookie", "Cadet", "Elite Cadet", "Veteran", "Marksman",
  "Sharpshooter", "Relentless", "Elite", "Legend", "AIR 1 Material",
];

export function levelFromXp(xp) {
  let lvl = 1;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i]) lvl = i + 1;
  const cur = LEVELS[lvl - 1];
  const next = LEVELS[lvl] ?? null;
  return {
    level: lvl,
    name: LEVEL_NAMES[lvl - 1] || "Legend",
    progress: next ? Math.min(100, Math.round(((xp - cur) / (next - cur)) * 100)) : 100,
    toNext: next ? next - xp : 0,
  };
}

export default function DSBChallenge({ userData }) {
  // Language toggle — hook first, above every early return.
  const { t } = useLang();
  const { setCTXSlug, setSK } = useNMNContext();
  const [xp, setXp] = useState(null); // { total_xp, weekly_xp }
  const [board, setBoard] = useState([]);
  const [myRank, setMyRank] = useState(null);
  const [todayQuiz, setTodayQuiz] = useState(false);
  const [todayGulp, setTodayGulp] = useState(false);
  const [todaySos, setTodaySos] = useState(false);
  const [weekDi, setWeekDi] = useState(false); // Weekly DI banked this ISO week?
  // "NEW" pill on the Weekly DI card until the student banks their
  // FIRST run ever — then it never shows again (their own trainer_runs
  // are the state; no schema change, no localStorage).
  const [everDi, setEverDi] = useState(true); // assume seen until proven new
  const [activeTrainer, setActiveTrainer] = useState(() => {
    // Dashboard deep link (Daily RC tile): open a trainer directly.
    try {
      if (typeof window !== "undefined") {
        const v = window.sessionStorage.getItem("dsb_open");
        if (v) {
          window.sessionStorage.removeItem("dsb_open");
          return v;
        }
      }
    } catch {
      /* storage blocked: open the home view */
    }
    return null;
  }); // trainer id | null
  // Sim Room: { stage: 0|1|2, results: { quiz, gulp, sos } } or null
  const [sim, setSim] = useState(null);
  const [simSummary, setSimSummary] = useState(null);
  const [todayRc, setTodayRc] = useState(false); // Daily RC banked today? (Dec 2026)
  // mini-tour: auto on first visit, replay via "How it works?".
  // Only rendered on the home view (trainers/sim take over the page).
  const [tourRun, setTourRun] = useFirstVisitTour("tour_dsb_v1");

  useEffect(() => {
    if (!userData?.email) return;
    supabase.rpc("get_my_xp", { p_email: userData.email }).then(({ data, error }) => {
      if (!error && Array.isArray(data) && data.length) setXp(data[0]);
    });
    supabase.rpc("get_weekly_xp_leaderboard").then(({ data, error }) => {
      if (!error && Array.isArray(data)) setBoard(data);
    });
    supabase.rpc("get_my_weekly_xp_rank", { p_email: userData.email }).then(({ data, error }) => {
      if (!error && Array.isArray(data) && data.length) setMyRank(data[0]);
    });

    // Today's missions, one query over the student's own trainer runs
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    supabase
      .from("trainer_runs")
      .select("trainer")
      .eq("user", userData.email)
      .gte("created_at", startOfToday.toISOString())
      .then(({ data }) => {
        const done = new Set((data || []).map((r) => r.trainer));
        setTodayQuiz(done.has("daily-quiz"));
        setTodayGulp(done.has("gulp-protocol"));
        setTodaySos(done.has("skip-or-solve"));
        setTodayRc(done.has("daily-rc"));
      });

    // Weekly DI runs on a weekly clock (resets Monday), not daily
    supabase
      .from("trainer_runs")
      .select("id")
      .eq("user", userData.email)
      .eq("trainer", "weekly-di")
      .gte("created_at", startOfWeekISO())
      .limit(1)
      .then(({ data }) => setWeekDi(Boolean(data && data.length)));

    // Ever banked a Weekly DI? Drives the one-time "NEW" pill.
    supabase
      .from("trainer_runs")
      .select("id")
      .eq("user", userData.email)
      .eq("trainer", "weekly-di")
      .limit(1)
      .then(({ data }) => setEverDi(Boolean(data && data.length)));
  }, [userData?.email, activeTrainer, sim]);

  const lvl = useMemo(() => levelFromXp(xp?.total_xp || 0), [xp]);
  const missionDone = [todayQuiz, todayGulp, todaySos];
  const missionsDone = missionDone.filter(Boolean).length;

  const goTo = (slug, key) => {
    setCTXSlug(slug);
    if (key) setSK(new Set([key]));
  };

  // The Sim Room trio — stage order matches the stepper.
  const STAGES = ["daily-quiz", "gulp-protocol", "skip-or-solve"];
  const STAGE_NAMES = ["QA Quiz", "Gulp", "Skip/Solve"];
  const STAGE_KEYS = ["quiz", "gulp", "sos"];

  const missions = [
    {
      done: todayQuiz,
      title: "Daily QA quiz",
      sub: "10 questions · same set for all of India today",
      xp: "+40 XP",
      onClick: () => setActiveTrainer("daily-quiz"),
    },
    {
      done: todayGulp,
      title: "Gulp Protocol, 1 passage",
      sub: "Speed reading · 350+ WPM target",
      xp: "+30 XP",
      onClick: () => setActiveTrainer("gulp-protocol"),
    },
    {
      done: todaySos,
      title: "Skip or Solve, 10 rounds",
      sub: "Trap detection · 8s per question",
      xp: "+50 XP",
      onClick: () => setActiveTrainer("skip-or-solve"),
    },
  ];

  // ── Sim Room orchestration ──
  // 2026-09 no-re-attempts rule: banked missions can only be
  // REVIEWED, never replayed — so the Sim Room only runs the
  // pending stages, and with all three banked the Start affordance
  // becomes "Review today's runs" (opens the first mission's
  // read-only review; each trainer guards re-entry itself too).
  const firstPendingStage = (from) => {
    for (let i = from; i < 3; i++) if (!missionDone[i]) return i;
    return -1;
  };
  const allBanked = missionsDone === 3;
  const enterSimRoom = () => {
    setSimSummary(null);
    const start = firstPendingStage(0);
    if (start === -1) {
      // everything banked today — open the review walkthrough
      setActiveTrainer("daily-quiz");
    } else {
      setSim({ stage: start, results: {} });
    }
  };
  const onStageComplete = (stats) => {
    setSim((prev) => {
      if (!prev) return prev;
      const results = { ...prev.results, [STAGE_KEYS[prev.stage]]: stats };
      let next = prev.stage + 1;
      while (next < 3 && missionDone[next]) next += 1;
      if (next >= 3) {
        setSimSummary(results);
        return null;
      }
      return { ...prev, stage: next, results };
    });
  };
  const exitSim = () => {
    setSim(null);
    setSimSummary(null);
  };

  const trainers = [
    { Icon: BookOpen, name: "Daily RC", tag: "Hard reading · new passage daily", desc: "One tough passage a day across mixed genres, five close-call questions. Same passage for every student.", live: true, done: todayRc, open: () => setActiveTrainer("daily-rc") },
    { Icon: Target, name: "Skip or Solve", tag: "Decision trainer", desc: "8 seconds a question. Solve the scorers, skip the traps.", live: true, done: todaySos, open: () => setActiveTrainer("skip-or-solve") },
    { Icon: Zap, name: "Gulp Protocol", tag: "Speed reading", desc: "Process 3–5 word chunks at 350+ WPM. Built for VA's reading load.", live: true, done: todayGulp, open: () => setActiveTrainer("gulp-protocol") },
    { Icon: BarChart3, name: "Weekly DI", tag: "Data interpretation · resets Monday", desc: "One very hard set a week: tables, caselets and puzzles, five questions, one attempt. No feedback until you submit.", live: true, done: weekDi, doneLabel: "Review this week's run", isNew: !everDi, open: () => setActiveTrainer("weekly-di") },
    { Icon: Skull, name: "Sudden Death", tag: "One wrong = out", desc: "No second chances. How long can you survive?", red: true, live: true, open: () => setActiveTrainer("sudden-death") },
  ];

  // ── All hooks above this line — early returns start here ──

  // ── Sim Room: guided back-to-back session with stepper ──
  if (sim) {
    const StageComp = [DailyQuiz, GulpProtocol, SkipOrSolve][sim.stage];
    return (
      <div className="w-full flex flex-col overflow-y-auto pr-0 md:pr-4" style={{ color: "var(--c-text-primary)", textAlign: "left" }}>
        <div className="flex items-center gap-2 mt-10 mb-2 max-w-[760px]">
          {STAGE_NAMES.map((n, i) => {
            const isDone = missionDone[i] || Object.keys(sim.results).includes(STAGE_KEYS[i]);
            const isActive = i === sim.stage;
            return (
              <div key={n} className="flex items-center gap-2 flex-1" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: isActive ? "var(--c-brand-gold)" : isDone ? "var(--c-success)" : "var(--c-text-tertiary)" }}>
                <span className="grid place-items-center shrink-0" style={{ width: 24, height: 24, borderRadius: 99, fontSize: 11, background: isActive ? "var(--c-brand-gold-tint)" : isDone ? "var(--c-success-soft)" : "var(--c-surface-sunken, var(--c-surface-muted))", border: isActive ? "1px solid var(--c-brand-gold)" : "none" }}>
                  {isDone && !isActive ? "✓" : i + 1}
                </span>
                {n}
                {i < 2 && <span className="flex-1" style={{ height: 2, background: "var(--c-surface-sunken, var(--c-surface-muted))" }} />}
              </div>
            );
          })}
        </div>
        <StageComp key={sim.stage} userData={userData} onExit={exitSim} onSimComplete={onStageComplete} />
      </div>
    );
  }

  // ── Sim Room summary ──
  if (simSummary) {
    const earned =
      (simSummary.quiz ? 40 : 0) + (simSummary.gulp ? 30 : 0) + (simSummary.sos ? 50 : 0);
    return (
      <div className="w-full flex flex-col overflow-y-auto pr-0 md:pr-4" style={{ color: "var(--c-text-primary)", textAlign: "left" }}>
        <div className="p-6 md:p-7 max-w-[760px] mt-10 rounded-[16px] border" style={{ background: "var(--c-surface)", borderColor: "var(--c-mock-banner-line)", boxShadow: "var(--c-shadow-xs)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--c-brand-gold)", marginBottom: 8 }}>
            🏁 Simulation complete
          </div>
          <h2 className="ds-display" style={{ fontSize: 26 }}>
            Session banked: <span className="ds-grad-text">+{earned} XP</span>
          </h2>
          <div className="grid gap-3 mt-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))" }}>
            {[
              ["QA quiz", simSummary.quiz],
              ["Gulp passage", simSummary.gulp],
              ["Skip or Solve", simSummary.sos],
            ].map(([l, v]) => (
              <div key={l} className="rounded-[12px] border p-4" style={{ background: "var(--c-surface-muted, var(--c-bg))", borderColor: "var(--c-border-faint)" }}>
                <div style={{ fontSize: 10.5, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--c-text-tertiary)" }}>{l}</div>
                <div className="ds-display" style={{ fontSize: 21, marginTop: 6, color: v ? "var(--c-text-primary)" : "var(--c-text-tertiary)" }}>
                  {v || "done earlier"}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-[12px] mt-5 p-4" style={{ background: "var(--c-brand-gold-tint)", border: "1px solid var(--c-border-faint)", fontSize: 13.5, lineHeight: 1.65, color: "var(--c-text-secondary)" }}>
            <b style={{ color: "var(--c-brand-gold)" }}>Simulation complete.</b> All reps done in one sitting, this is the daily habit that compounds. Come back tomorrow: a fresh shared quiz drops and the missions reset at midnight.
          </div>
          <button type="button" onClick={exitSim} className="mt-6 inline-flex items-center gap-2" style={{ background: "var(--c-mock-banner-btn-bg)", color: "var(--c-mock-banner-btn-fg)", fontWeight: 600, fontSize: 13.5, borderRadius: 999, padding: "11px 26px", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
            Back to missions <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  // Daily missions carry `banked` — once today's run exists the
  // trainer opens in read-only review even on direct state entry.
  if (activeTrainer === "daily-quiz") {
    return (
      <div className="w-full flex flex-col overflow-y-auto pr-0 md:pr-4 pt-8" style={{ textAlign: "left" }}>
        <DailyQuiz userData={userData} banked={todayQuiz} onExit={() => setActiveTrainer(null)} />
      </div>
    );
  }
  if (activeTrainer === "skip-or-solve") {
    return <SkipOrSolve userData={userData} banked={todaySos} onExit={() => setActiveTrainer(null)} />;
  }
  if (activeTrainer === "sudden-death") {
    return <SuddenDeath userData={userData} onExit={() => setActiveTrainer(null)} />;
  }
  if (activeTrainer === "gulp-protocol") {
    return <GulpProtocol userData={userData} banked={todayGulp} onExit={() => setActiveTrainer(null)} />;
  }
  if (activeTrainer === "daily-rc") {
    return <DailyRCTrainer userData={userData} onExit={() => setActiveTrainer(null)} />;
  }
  if (activeTrainer === "weekly-di") {
    return <WeeklyDI userData={userData} onExit={() => setActiveTrainer(null)} />;
  }

  return (
    <div className="w-full flex flex-col overflow-y-auto pr-0 md:pr-4" style={{ color: "var(--c-text-primary)", textAlign: "left" }}>
      {/* ── Header — D1 quiet chrome ── */}
      <header className="mt-6">
        <PageHeader
          kicker="DSB Challenge"
          title="Level up your IPMAT"
          accent="game."
          subtitle="Daily missions, skill trainers and the all-India arena. Every rep earns XP."
          right={
            <button
              type="button"
              onClick={() => setTourRun(true)}
              style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, color: "var(--c-text-tertiary)", textDecoration: "underline", textUnderlineOffset: 3, padding: 0 }}
            >
              How it works?
            </button>
          }
        />
      </header>

      {/* ── Hero: Today's quiz (protagonist) + Level/XP — preview-sweep §5 ── */}
      <div className="grid lg:grid-cols-[1.55fr_1fr] gap-4 mb-8">
        <div className="rounded-[16px] border p-6" data-tour="dsb-missions" style={{ background: "var(--c-surface)", borderColor: "var(--c-border-faint)", boxShadow: "var(--c-shadow-xs)" }}>
          {/* protagonist header — violet icon tile, meta line, gold Start → (Sim Room) */}
          <div className="flex items-center gap-4 flex-wrap" style={{ paddingBottom: 14, borderBottom: "1px solid var(--c-border-faint)", marginBottom: 4 }}>
            <span
              className="grid place-items-center shrink-0"
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: "rgba(139, 92, 246, 0.14)" /* violet tint, no --c-violet token yet (preview §5) */,
                color: "rgba(139, 92, 246, 1)" /* violet, reads on both themes */,
              }}
            >
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                <path d="M13 2L4 14h6l-1 8 9-12h-6z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div style={{ fontSize: 15, fontWeight: 600, color: "var(--c-text-primary)" }}>Today&apos;s quiz</div>
              <div style={{ fontSize: 11.5, color: "var(--c-text-tertiary)", marginTop: 2 }}>
                {missionsDone} / 3 missions done · resets 12:00 AM
              </div>
            </div>
            <button
              type="button"
              onClick={enterSimRoom}
              className="inline-flex items-center gap-2 shrink-0"
              style={{ background: "var(--c-brand-gold)", color: "var(--c-text-on-brand)", fontWeight: 600, fontSize: 13, borderRadius: 999, padding: "10px 24px", border: "none", cursor: "pointer", fontFamily: "inherit" }}
            >
              {allBanked ? "Review today's runs" : "Start"} <ArrowRight size={15} />
            </button>
          </div>
          {missions.map((m, i) => (
            <div
              key={m.title}
              onClick={m.onClick}
              className="flex items-center gap-3"
              style={{
                padding: "12px 0",
                borderBottom: i < missions.length - 1 ? "1px solid var(--c-border-faint)" : "none",
                opacity: m.done ? 0.75 : 1,
                cursor: "pointer",
              }}
            >
              <div className="grid place-items-center shrink-0" style={{ width: 34, height: 34, borderRadius: 10, background: m.done ? "var(--c-success-soft)" : "var(--c-brand-gold-tint)", color: m.done ? "var(--c-success)" : "var(--c-brand-gold)", fontSize: 15, fontWeight: 700 }}>
                {m.done ? "✓" : <Flame size={16} />}
              </div>
              <div className="min-w-0 flex-1">
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--c-text-primary)" }}>{m.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--c-text-tertiary)" }}>{m.done ? "done today, tap to review your run" : m.sub}</div>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 600, color: m.done ? "var(--c-success)" : "var(--c-brand-gold)", whiteSpace: "nowrap" }}>
                {m.done ? "Review →" : m.xp}
              </div>
            </div>
          ))}
          <div style={{ fontSize: 12, color: "var(--c-text-tertiary)", paddingTop: 10, borderTop: "1px solid var(--c-border-faint)" }}>
            {allBanked
              ? "All three done. Tap any mission to see today's run."
              : "Start runs the pending missions back to back · or tap any mission"}
          </div>
        </div>

        {/* level / XP card — LEVEL n · XP, gradient bar, XP-to-next */}
        <div className="rounded-[16px] border p-6 flex flex-col" style={{ background: "var(--c-surface)", borderColor: "var(--c-mock-banner-line)", boxShadow: "var(--c-shadow-xs)" }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--c-text-secondary)" }}>
            Level {lvl.level} · {(xp?.total_xp || 0).toLocaleString()} XP
          </div>
          <div className="ds-grad-text ds-display" style={{ fontSize: 24, marginTop: 6, letterSpacing: "-0.02em" }}>
            {lvl.name}
          </div>
          <div style={{ height: 6, borderRadius: 999, background: "var(--c-surface-sunken, var(--c-surface-muted))", overflow: "hidden", marginTop: 14 }}>
            <div style={{ height: "100%", borderRadius: 999, width: `${lvl.progress}%`, background: "var(--c-stat-grad)" }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--c-text-tertiary)", marginTop: 8 }}>
            {lvl.toNext > 0 ? `${lvl.toNext.toLocaleString()} XP to Level ${lvl.level + 1}` : "Max level. Hold it."}
            {" · "}this week: <b style={{ color: "var(--c-brand-gold)" }}>{(xp?.weekly_xp || 0).toLocaleString()} XP</b>
          </div>
          <div style={{ marginTop: 16, borderTop: "1px dashed var(--c-border-soft)", paddingTop: 12, fontSize: 12, color: "var(--c-text-secondary)", lineHeight: 1.7 }}>
            XP comes from everything: <b style={{ color: "var(--c-brand-gold)" }}>mocks +100</b> ·{" "}
            <b style={{ color: "var(--c-brand-gold)" }}>tests +50</b> ·{" "}
            <b style={{ color: "var(--c-brand-gold)" }}>daily quiz +40</b> ·{" "}
            <b style={{ color: "var(--c-brand-gold)" }}>trainer runs +30–50</b>. Your entire history already counts.
          </div>
        </div>
      </div>

      {/* ── Skill trainers (Phase B) ── */}
      <div className="flex justify-between items-baseline mb-3">
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--c-brand-gold)" }}>Skill trainers</div>
        <span style={{ fontSize: 11.5, color: "var(--c-text-tertiary)" }}>unique to IPM Careers</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-8" data-tour="dsb-trainers">
        {trainers.map(({ Icon, name, tag, desc, red, live, done, doneLabel, isNew, open }) => (
          <div
            key={name}
            onClick={live ? open : undefined}
            className="rounded-[14px] border p-5 transition-all"
            style={{
              background: "var(--c-surface)",
              borderColor: "var(--c-border-faint)", // gold only on hover
              opacity: live ? 1 : 0.75,
              cursor: live ? "pointer" : "default",
              boxShadow: live ? "var(--c-shadow-xs)" : "none",
            }}
            onMouseEnter={(e) => { if (live) e.currentTarget.style.borderColor = "var(--c-brand-gold)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--c-border-faint)"; }}
          >
            <div className="grid place-items-center mb-3" style={{ width: 38, height: 38, borderRadius: 12, background: red ? "var(--c-danger-soft)" : "var(--c-brand-gold-tint)", color: red ? "var(--c-danger)" : "var(--c-brand-gold)" }}>
              <Icon size={18} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--c-text-primary)", display: "flex", alignItems: "center", gap: 7 }}>
              {name}
              {isNew && (
                <span style={{ fontSize: 8.5, fontWeight: 800, letterSpacing: "0.09em", textTransform: "uppercase", borderRadius: 999, padding: "2.5px 8px", background: "var(--c-stat-grad)", color: "#241a05" }}>
                  New
                </span>
              )}
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: red ? "var(--c-danger)" : "var(--c-brand-gold)", margin: "3px 0 7px" }}>{tag}</div>
            <p style={{ fontSize: 12, color: "var(--c-text-secondary)", lineHeight: 1.55 }}>{desc}</p>
            {live ? (
              <div className="inline-flex items-center gap-1.5" style={{ marginTop: 10, fontSize: 11.5, fontWeight: 700, color: done ? "var(--c-success)" : "var(--c-brand-gold)" }}>
                {done ? doneLabel || "Review today's run" : "Play now"} <ArrowRight size={13} />
              </div>
            ) : (
              <div style={{ marginTop: 10, fontSize: 10.5, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--c-text-tertiary)" }}>Coming soon</div>
            )}
          </div>
        ))}
      </div>

      {/* ── Badge vault (Phase C) ── */}
      {/* ── Vault & arena — always side by side (2026-08: vault is a
          fixed 7-tile card, no expanded mode) ── */}
      <div className="flex justify-between items-baseline mb-3">
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--c-brand-gold)" }}>Vault &amp; arena</div>
        <span style={{ fontSize: 11.5, color: "var(--c-text-tertiary)" }}>weekly league · resets Monday</span>
      </div>
      <div className="grid lg:grid-cols-2 items-start gap-4 mb-10" data-tour="dsb-arena">
        <BadgeVault userData={userData} totalXp={xp?.total_xp || 0} />

        <div className="rounded-[16px] border p-6" style={{ background: "var(--c-surface)", borderColor: "var(--c-border-faint)", boxShadow: "var(--c-shadow-xs)", flexShrink: 0 }}>
          <div className="ds-display" style={{ fontSize: 19 }}>This week&apos;s arena</div>
          <div style={{ fontSize: 12, color: "var(--c-text-tertiary)", marginTop: 3 }}>XP earned this week · all IPM Careers students</div>
          <div className="mt-3">
            {board.length === 0 && (
              <div style={{ fontSize: 13, color: "var(--c-text-tertiary)", textAlign: "center", padding: "18px 0" }}>
                The arena fills as students earn XP this week, be the first on the board.
              </div>
            )}
            {board.slice(0, 6).map((r, i, arr) => (
              <div key={i} className="flex items-center gap-3" style={{ padding: "10px 0", borderBottom: i < arr.length - 1 || myRank?.rank ? "1px solid var(--c-border-faint)" : "none" }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, fontWeight: 600, color: i < 3 ? "var(--c-brand-gold)" : "var(--c-text-tertiary)", width: 30, flexShrink: 0 }}>#{r.rank ?? i + 1}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--c-text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</span>
                <span style={{ marginLeft: "auto", fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 600, color: "var(--c-text-primary)", flexShrink: 0 }}>{r.xp}</span>
              </div>
            ))}
            {myRank?.rank && (() => {
              const third = board[2];
              const gap = third && myRank.rank > 3 ? Number(third.xp) - Number(myRank.xp) : null;
              return (
                <div className="flex items-center gap-3 rounded-[10px] mt-2" style={{ padding: "10px 10px", background: "linear-gradient(90deg, var(--c-brand-gold-tint), transparent 80%)" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, fontWeight: 600, color: "var(--c-brand-gold)", width: 30, flexShrink: 0 }}>#{myRank.rank}</span>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: "block", fontSize: 13.5, fontWeight: 700, color: "var(--c-brand-gold)" }}>You</span>
                    {gap > 0 && (
                      <span style={{ display: "block", fontSize: 10, letterSpacing: "0.06em", color: "var(--c-text-tertiary)" }}>
                        {gap} XP TO #3, ek quiz aur ek trainer run
                      </span>
                    )}
                  </span>
                  <span style={{ marginLeft: "auto", fontFamily: "'JetBrains Mono', monospace", fontSize: 12.5, fontWeight: 600, color: "var(--c-brand-gold)", flexShrink: 0 }}>{myRank.xp}</span>
                </div>
              );
            })()}
          </div>
        </div>
      </div>

      <PortalTour
        steps={DSB_TOUR_STEPS(t)}
        storageKey="tour_dsb_v1"
        run={tourRun}
        onClose={() => setTourRun(false)}
        labelPrefix="DSB tour"
      />
    </div>
  );
}
