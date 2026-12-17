# IPM Careers Study Portal — study.ipmcareer.com

Next.js (pages router) + Supabase student portal for IPMAT coaching. Owner (edu) is
non-technical: explain in plain language, give copy-paste commands, never assume he
reads code. Vercel deploys from `main`; day-to-day work happens on branch `redesign`.

## Golden rules (owner has enforced each of these repeatedly)

1. **Never run git write commands yourself** (add/commit/push/checkout/merge). Hand the
   owner one copy-paste block instead:
   `npm run build && git add -A && git commit -m "..." && git checkout main && git merge redesign && git push && git checkout redesign`
   Reading (`git log`, `git status`, `git show HEAD:file > file` for restores) is fine.
2. **Never print credentials.** Scripts read `.env.local` with
   `env.match(/^SUPABASE_SERVICE_KEY=(.*)/m)`. The local Cloudinary vars are
   placeholders (real ones only in Vercel). ANON key is public, service key is not.
3. **Never touch `styles/globals.css`.**
4. After ANY component/page edit run `node scripts/check-parse.js` AND
   `node scripts/ssr-check.js` (~284 assertions). If an intentional change trips an
   ssr-check assertion, UPDATE the assertion — never revert approved code.
   ssr-check's `stateQueue` is ordered useState fixtures: inserting a useState into a
   component shifts every later fixture for it.
5. React hooks must sit ABOVE any early-return guard.
6. **All list-type content** (Statements:, Conditions:, (I)(II), bullets, Input/Step,
   numbered sentences) must render one-per-`<p>` in question HTML — owner has flagged
   paragraph-blobs four times. Always run a text-level splitter and spot-render before
   declaring question imports done.
7. Data-only changes (Supabase rows) need NO push — tell the owner it is live already.
8. `ipmcareer.in` is an expired domain — never reintroduce it. Use study.ipmcareer.com.
9. Never name competitor coaching brands in any student-facing output.
10. PHONE VIEW (owner, Dec 15 2026: "dont you check this on a regular basis"): every UI change
   must be checked at 390px phone width before handing over (render a 390px preview and
   screenshot it). The fixed top-right chips (bell right 16, theme 64, language 166 on phones)
   float over the top ~50px of every page: never give banners/headers a fixed right gutter
   that only makes sense on desktop (DemoBanner had paddingRight 340 → one-word column on phones).

## Mock import routine (PDF → portal)

mock_test (config JSON: timeout/switch_section/instructions/public_access/featured)
→ mock_groups section rows (subject, pos/neg, seq, per-section `time` secs)
→ modules in table `mock` → link rows {test:null, isPsuedo:true, parent_sub, module}
→ mock_questions {parent, seq, question:STEM-HTML, slug:'<parent><4 rand chars>',
   isActive:true, correct:0, options:[{text:'',title,isCorrect}], explanation,
   type:'options' | 'input' with options:{answer:"…"}} — the stem HTML goes in
   `question`; `slug` is a short code, NOT the stem (Mock 11 Oct 17: stems were put
   in slug → player showed options with no question text).
→ access_meta {type:'mt', course_id, content_id} — WITHOUT access_meta rows the mock is
   invisible to students (admin still sees it — deceptive when testing).
Structure always clones the SIBLING mocks' pattern, never the PDF's.
IPMAT Indore pattern (tests 220 "Hash IPMAT Mock 1", 242 "Hash IPMAT Mock 2", 273 "Hash IPMAT Mock 3" (Nov 12 2026; replaced old test 105 "Hash IPMAT Mock 3 (2026)", now config.hidden, 49 plays kept, backup health-reports/backup-hash-mock3-test105-2026-11-12.json), cat 39, courses 1/12; Mock 3 (273) was free Nov 12 then LOCKED again for free students the same day (public_access false, owner directive; courses 1/12 only); VA para-jumbles are type:input; sentence-correction Qs whose options rewrite the WHOLE sentence get NO underline + "Choose the option that best corrects the sentence" (owner Nov 12: whole-sentence underline looked wrong); review copy test 275 DELETED Nov 19 with its 1 owner play):
3 sections, subjects 179/180/181 (QA-SA 15 input Qs +4/0, QA-MCQ 30 +4/−1, VA 45 +4/−1),
2400s each, timeout 7200, switch_section false.
OLD "IPMAT Indore" category (cat 7, tests 19, 21-37, 39, 63) REMOVED Dec 14 2026 (owner directive):
category row deleted, all 20 tests config.hidden + courses [] + access_meta removed (config.removed_category7);
2792 student plays kept; full backup health-reports/backup-ipmat-indore-cat7-2026-12-14.json. Do not restore.
Same day: cat 39 renamed "IPMAT Indore 2026" → "IPMAT Indore" and now holds ONLY Hash IPMAT Mocks 1/2/3
(220/242/273). The other 11 (105,106,117,128,134,184-187,189,191) got category NULL + hidden + courses [] +
access_meta removed (config.removed_from_category=39); plays kept; backup health-reports/backup-cat39-cleanup-2026-12-14.json.
HASH IPMAT MOCK 4 = test 281 (Dec 14 2026, from owner's Word file): groups 1257/1259/1261, modules 633/634/635;
QA SA 15 + QA MCQ 30 (file had only 29; we ADDED MCQ seq 25, an original milk-replacement question, 729:271) + VA 45 (para-jumbles = VA Q19-23, type:input, mid-section as in the file);
locked (courses 1/12). The file had no solutions: explanations written by us. Changes vs file: SA Q2/Q8/Q14/Q15 had
non-numeric answers (interval, 7:9, 1125√2π, "72 and 80") → reworded to a+b+c=4.5, p+q=16, k=1125, m+M=152 (keypad
takes digits . - only); MCQ Q21 file key D was WRONG → keyed C ((3+√33)/2). Source build: outputs/hm4/.
Review copy test 298 was created then DELETED Dec 14 (owner: "no separate copy"). Mock 4 (281) was briefly
switch_section TRUE for the owner's check, then LOCKED again (false, 40 min per section) the same day after owner approval.
COMING-SOON PLACEHOLDERS: Hash IPMAT Mocks 5–20 = tests 282–297 (seq 5–20, cat 39, config.coming_soon, courses 1/12,
access_meta 1/12, no sections). Same rule as NPAT: FILL the existing row when the owner sends Mock n.
IIM Bangalore UG pattern (cat 13, tests 219/221-223/238-241/244+): section ORDER for
MOCK 10 AND BEYOND (tests 245-250, 271 = Mock 16, all future) is QADI → LR → VA (owner
directive Nov 11 2026: QADI seq 1, LR seq 2, VA seq 3; instructions2 line 5 rewritten;
config.section_order_history [{until, subjects:[91,92,90]}] keeps OLD plays' section
times right — lib/playTiming reorders by answer `ts`, else by that history). Mocks 1-9 keep
VA → LR → QADI (owner directive Oct 16 2026): VA 15 Qs (subject 91, 1800s, seq 1),
LR 15 Qs (subject 92, 2700s, seq 2), QADI 30 Qs with DI folded in (subject 90, 3600s,
seq 3) [Mock 10+: QADI seq 1, LR seq 2, VA seq 3]; timeout 8100, +3/−1. Mock 16 (test 271)
is FREE for all (public_access, owner Nov 11). Owner directive Nov 12: Mock 16 QADI Q6 keyed C (36) and LR Q2 keyed B (PDF keys) — explanations cut to the Answer line, plays rescored; backup health-reports/backup-mock16-keys-2026-11-12.json. Do not "fix" these back. (Review copy test 272 deleted Nov 12 after owner check.) Section tab names are exactly VA / LR / QADI
(mock_subjects 91/92/90 titles — shared by ALL IIM B mocks) and instructions2 must
list the sections in that order with those names.
NPAT pattern (NEW series from Oct 28 2026, cat 15, test 251 "NPAT Mock 1" onward): 120 Qs
in 3 sections — VA 40 (subject 211), QA 40 (subject 212), LR 40 (subject 213); these three
subjects are SHARED by every new NPAT mock (label "NPAT"); +1/0 (no negative), ONE 100-min
timer (timeout 6000, switch_section TRUE — real NPAT has no sectional limit; group time
2000 each is unused), courses 1/11/12 in access_meta AND config.courses. Section order is
the paper's own: VA → QA → LR. Mock 1 (251) is the FREE demo mock (public_access).
NPAT PATTERN UPDATED Dec 7 2026 (owner sent new Mock 1 PDF): QA 60 (Q1-60, "Quantitative
Reasoning", subject 212, seq 1) → LR 40 (Q61-100, subject 213, seq 2) → VA 20 (Q101-120,
"Verbal Reasoning", subject 211, seq 3); still 120 Qs, 100 min, +1/0, one timer. Use this for
Mocks 2–10 too. New Mock 1 = test 278 (groups 1247/1249/1251, modules 628/629/630, FREE demo,
seq 1); old 251 renamed "NPAT Mock 1 (old pattern)", config.hidden, courses [], access_meta
removed (8 plays kept; backup health-reports/backup-npat-mock1-test251-2026-12-07.json).
Mock 1 PDF quirks: LR/VR "Directions (Q26-Q28)"-style ranges are the source's OLD numbering
(renumber or drop), stray headings ("SYLLOGISMS (Questions R25 to R28)") glued onto the end
of solutions, math written in words ("x squared", "root 3", "A complement") and solution
typos (Q4 f(4)→f(2), Q11 g(2)→g(3)). DI set stems + passage reused from the old 251 rows
(chart images npat-mock1-di1..3.png).
OLD NPAT tests 97–101 were HIDDEN Oct 28 (config.hidden, courses emptied, access_meta
rows removed — backup in outputs/old-npat-access-backup.json; 87 plays preserved).
COMING-SOON PLACEHOLDERS: NPAT Mocks 2–10 = tests 252–260 (seq 2–10), config.coming_soon
=true, start_time null, no sections/questions yet. MockTests.js renders them as locked
"Upcoming · coming soon" for everyone; /mock/[slug] shows "coming soon". WHEN THE OWNER
SENDS MOCK n: FILL THE EXISTING placeholder row (same id/uid) — add groups/modules/
questions, then set coming_soon=false and start_time=now. Never create a duplicate row.
CHRIST UNIVERSITY pattern (NEW series Oct 31 2026, mock_categories 54 "Christ University", test 261
"Christ University Mock 1" onward): 120 Qs, 6 sections in paper order — English 25 (subject 214),
Reasoning 25 (215), GK 20 (216), Maths 20 (217), DI 20 (218), Accounting 10 (219); subjects SHARED
by every Christ mock (label "Christ"); +1 / −0.25, ONE 90-min timer (timeout 5400, switch_section
TRUE, group time 900 each unused), calculator off, ONLY course 13 "Christ University" (own course,
owner directive; access_meta AND config.courses), Mock 1 = free demo (public_access). Placeholders
Mocks 2–10 = tests 262–270 — ALL FILLED Nov 25 2026 (modules 572–625, LOCKED: course 13 only, public_access
false; charts pdfs/mock-assets/christ-mockN-diK.png; placeholder backup health-reports/backup-christ-placeholders-2026-11-25.json).
Christ PDF quirks: Mocks 8/9 use "DIRECTIONS for Qa to Qb" blocks instead of PASSAGE/SET headers; some tables
are flattened to one text line in the PDF (M5 Q35-38 Letter/Symbol, M7 Q31-34 points table) and M6 Q101 prints two
tables as one — rebuilt by hand; a coding symbol "^" before a digit became a superscript (M5 Q35 "%:^8?=").
mock_groups.neg was BIGINT → −0.25 impossible: owner must run
`alter table public.mock_groups alter column neg type numeric using neg::numeric;` — until then
test 261 is config.hidden with neg 0; afterwards set neg −0.25 on groups 1093–1098 and unhide.
(neg ALTER done Oct 31; groups now −0.25.) mock_plays.score is ALSO bigint → a 2.5 score made
submitMock fall through to the last-resort insert (which used to DROP `user` — fixed: it keeps the
student now). Needs `alter table public.mock_plays alter column score type numeric using
score::numeric;` then re-test the rank RPCs (snapshot in /tmp is not durable — just call
get_alltime_ipmat_rank / get_weekly_ipmat_rank / get_my_xp / get_my_badge_stats) and unhide 261.
DONE Oct 31: mock_plays.score is numeric, rank RPCs unchanged, 261 LIVE (robot e2e: 3 right +
2 wrong = 2.5 saved, leaderboard/result/analytics OK, demo opens it).
Christ PDFs (IPM Careers ReportLab) parse cleanly from pdftohtml -xml: Q rows, "(k)" options,
"Answer: (k)" bold, "Solution"; superscripts are font size 10/11 cells (→ <sup>); DI sets carry a
chart image AND a text table (upload chart to pdfs/mock-assets/christ-mockN-diK.png, keep both).
Watch for: caselet/directions blocks with headers like "Directions (Q13–Q15):" that
parsers miss; chart IMAGES in PDFs (pdfimages -list) whose data questions need; RC
passage headers hidden inside previous Solution blocks. Section SPLITS come from the
PDF's own section headers ("Verbal Ability"/"Logical Reasoning"/"Quantitative
Aptitude"), which can sit unlabeled between a Solution block and the next Q — grep
for them BEFORE assigning questions to sections; never infer the split from question
content (Mock 10 Oct 17: Q30 Venn question was LR's 15th, wrongly put in QADI).
MANDATORY post-import audit (Oct 2026, after repeated student-caught defects) — run on
EVERY mock before telling the owner it is done: (1) exactly 4 options, exactly 1
correct; (2) no "ANSWER KEY" text leaked into any stem/explanation (it leaked into the
LAST question of 9 mocks); (3) no multi-bullet or ≥3-roman-numeral lists inside one
<p>; (4) "Hence <letter>" in explanations matches the keyed option (PDF option order
differs from ours — stale letters); (5) every <img> URL fetches 200 image/*; (6) stems
that mention a table/graph/chart contain an <img> or <table>; (7) stems whose LAST
paragraph ends with ":" while options look like list items (the committee-question bug:
the PDF's condition list became the options — PDFs can themselves omit the question
line; reconstruct from the PDF's own solution). Truncation sentinel: "I." at a line
start may be a swallowed "…opposite I." — roman-numeral splitters eat single letters.
(AUDIT 9) scan every option title for &lt;/&gt;/&amp;/&nbsp;/HTML tags — zero allowed
(swept clean across all 11 mocks, Oct 15 2026).
(8a) OPTION titles render as PLAIN TEXT in the player — never put HTML tags or
entities in options: literal < > &, unicode superscripts (²³⁴). Stems/explanations
ARE HTML. (8b) letter+digit is AMBIGUOUS: x2 may be x² (exponent) or x₂ (a point
name — subscript); the PDF flattens both, so every letter-digit token in math
questions must be adjudicated from context (Mock 9: Q50's x1,x2 were subscripts).
Multi-digit exponents (ax2018) flatten too. (8c) NO added headings above caselets
("Laptop Stack Puzzle", "Passage 1" etc.) — owner wants question content only.
(10) DI DATA CAN GO MISSING from the PDF while its questions remain: a stem that
references named data (months, departments, companies) with no table nearby means the
data block was either swallowed into the PREVIOUS question's solution (Mock 13: the
monthly-users line sat inside Q55's solution) or omitted entirely — reconstruct the
table from the solutions' arithmetic (Mock 13 workforce table). Matrix questions
written as "Row 1: ..." text or number blobs get a bordered determinant grid.
(11) Error-spotting/marked-word VA stems ((1)…(4), (a)…(d), slash-parts) render one
part per <p>.
(8) pdftotext DROPS blank lines between paragraphs — caselet/passage/DI-set paragraph
breaks MUST be rebuilt from pdftohtml -xml line gaps (same-page top-gap > ~23px = new
paragraph; across pages, break only after sentence-final punctuation). The owner checks
this (Mock 9); never ship a multi-paragraph block as one <p> blob.

## Demo portal (demo-that-sells)

Demo mode = `/demo` path OR demo email slee23137@gmail.com OR any signed-in account
with zero `enrollments` rows (admins exempt via /api/isAdmin). Gating: first OPEN mock
per category free (config.public_access), PYQ categories fully open, 5 concept easy
first-tests open (`levels.demo=true`, controlled by scripts/set-demo-concept-levels.mjs),
videos QA "Profit and Loss" + LR "Direction and Distance"/"Blood Relations" open with the
rest locked, VA pack fully locked, one free mentor call (second → upsell). Locked
anything opens the upgrade modal (lib/demo.js: WhatsApp wa.me/918299470392, plans
https://ipmcareer.com/hash-ipmat/). Demo account reseed: scripts/seed-demo-account.mjs.
RLS note: non-enrolled accounts only read `levels` rows flagged demo=true, and the
concept drawer must avoid the embedded questions join (statement timeout under RLS).

## Study stage / target year (Oct 31 2026 owner directive)

ProfileGate asks Class 9/10/11/12/Dropper + target IPMAT year (2027–2030); old profiles
get a one-question year popup. Year → student_profiles.target_year (sql/add-target-year.sql)
AND auth user_metadata.target_year (works before the SQL). lib/studyStage.js: target ≥2029
(or Class 9/10 with no year) = FOUNDATION → buildPlan(…, {foundation}) puts Number System →
Percentage → Ratio and Proportion → Average first, and easyEntry() opens EASY levels only
(m_categories.parent = chapter_id → levels.parent). 2027/2028 unchanged. Dashboard and My
Plan share the same day-seed. Ratio and Proportion has NO Easy level (3 × Moderate).
Video Lessons: packs ordered by id (QA first); "Explore by topic" strip grouped by pack, and
for demo accounts playable chapters (lib/demo DEMO_OPEN_VIDEO_CHAPTERS) first, locked last.
BROKEN VIDEOS GO LAST (owner directive, repeated Oct 31): scripts/video-health.mjs scans every
video (Bunny embed "<title>404" page / YouTube oEmbed non-200 / no link) and adds 10000 to seq
of broken videos, all-broken lessons and all-broken chapters (removes it when fixed). Runs
inside health-check daily. Oct 31: 342/889 broken — ALL 324 Bunny videos 404 (10 Bunny
libraries gone); dead chapters incl. Time and work, SI/CI, Mixture & Alligations, Averages.
Seq backup: health-reports/backup-video-seq-2026-10-31.json.

## Access-control landmines

- The `levels` SELECT policy grants by access_meta type='lvl' with value='all' (or a
  difficulty number) per course — it IGNORES content_id, so the admin panel's
  per-level course assignments do nothing. Every content-bearing course needs ONE
  {type:'lvl', course_id, value:'all'} row (added for courses 9/10/12 Oct 2026 after
  a test-series student saw 404s/empty drawers). `questions` read-access cascades
  from `levels`. If the owner ever wants genuinely selective per-course concept
  access, the policy itself must be rewritten to honor content_id.
- Mock list unlock reads config.courses (synced from access_meta type='mt' by the
  Oct 2026 sweep); keep both in sync when granting mocks to a course.

## Performance landmines

- NO NETWORK CALL MAY BE UNBOUNDED (Oct 29 2026 "Saving your result…" 6h incident):
  a 2h mock outlives the 1h access token, so submit triggers a token refresh; a stalled
  refresh fetch froze gotrue's queue and every getSession()/query behind it — the
  unguarded `await getAuthHeaders()` hung submit forever. Fixes: utils/supabaseClient
  browser client uses fetchWithTimeout (30s; storage objects exempt); getAuthHeaders
  races 6s then falls back to the stored token; mock submit is fully time-boxed, saves a
  device draft (`ipm_mock_draft_<testId>`, also autosaved during the test), checks for a
  landed play before retrying, and ends on a Retry screen with 30s auto-retry; reopening
  the mock offers "Submit saved attempt". Stuck OLD tabs: outputs/rescue-snippet.js
  (reads answers from React state, downloads backup, refreshes login, submits).
- EXPIRED LOGIN AT SUBMIT (Oct 31 2026 root cause of the daily slow submits): token
  lasts 1h, mocks 2h+, sleeping laptops/background tabs miss the auto-refresh. Fixes:
  the mock page renews the login every 5 min / on tab return when <20 min remain;
  submit sends refresh_token and /api/submitMock renews an expired login SERVER-side
  and returns `session` (client setSession). Overlay switches to "Saved ✓" once saved.
  health-check: "Expired-login submit" robot test; slow-submit events are verified
  against mock_plays; missing-stats plays are auto-backfilled.
- Mock page loads via /api/mockData (service role + list-equivalent access rule): the
  mock_groups RLS policy statement-times-out (57014, ~8s) for zero-enrollment/demo
  accounts — free demo mocks were stuck on "Loading...". Client RLS path kept as fallback.

- `serversupabase` DEGRADES TO AN ANON CLIENT IN THE BROWSER (no service key, no
  user session) — any client-side component using it reads through RLS as nobody
  and silently gets zero rows. Correct only in API routes / getServerSideProps.
  Client code uses `supabase` (session client). Oct 18 2026: the /test submit
  rescue-lookup and prior-attempt check both had this bug — flaky-network students
  stuck on "Saving your result" even when the insert had landed.
- CONCEPT RESULT/ANALYTICS STUCK ON "Loading your analytics…" (Dec 14 2026, many students for
  3+ days): pages/test/result + pages/test/analytics read `questions` in the browser; that RLS
  read statement-timed-out (Supabase edge logs: 19 × 500 on /rest/v1/questions in 24h). Fix:
  GET /api/playQuestions?uid=<plays.uid> (service role, owner-or-admin; plays.user = email) via
  lib/playQuestionsClient.loadPlayQuestions (API ×2, browser read last, all time-boxed).
  health-check "Concept analytics" calls it with the robot's own play. Any page that still reads
  `questions`/`mock_questions` from the browser for students is a suspect — move it server-side.
- HEALTH-CHECK EMAIL (Dec 14 2026): GitHub's failed-run mail only reaches the account that last
  edited the schedule; our commits use ipmcareer@IPMs-MacBook-Air.local (no GitHub account), so
  the owner never got mail. health-check now POSTs its report to /api/healthAlert (auth header
  x-health-key = SUPABASE_SERVICE_KEY) on every GitHub run; recipients HEALTH_ALERT_TO (Vercel
  env, comma list) or ADMIN_EMAILS. Local runs mail only with HEALTH_EMAIL=1.
- EMAIL WAS DOWN (found Dec 14 2026): ZeptoMail SMTP_* login fails "535 Authentication Failed",
  so password resets, PINs, result emails (sendPush/sendTest via pg_net trigger), announcements
  and health alerts all failed silently. lib/emailTransporter now tries INFO_SMTP_PASS
  (info@ipmcareer.com, Hostinger cpl28.main-hosting.eu:465, owner policy since Dec 4 2026, same
  as register.ipmcareer.com lib/mail.js) → GMAIL_APP_PASSWORD+GMAIL_USER → old SMTP_*; mailbox
  senders send From the mailbox with Reply-To the original. INFO_SMTP_PASS must be set in the
  study portal's Vercel env. Hostinger allows ~200 emails/hour for the whole domain.
- The `levels` embedded questions join (`*,questions!…`) statement-times-out under
  RLS (error 57014) for demo AND enrolled students — the concept drawer selects
  plain `*` for everyone (the question-count chip hides itself).

- Mock LIST pages read `mock_test_slim` / `mock_test_view_slim` (views = config minus
  the 25KB instructions HTML). Never point list pages back at the full tables; never
  write a config object read from a slim view back to `mock_test` (it would wipe
  instructions — fetch full config first).
- DB triggers must never block on synchronous HTTP (pg_net + EXCEPTION guard only);
  when portal breaks mysteriously, grep pg_proc prosrc for http calls first.
- Supabase project is in a US region; India-side slowness may be their gateway —
  check SQL Editor speed vs REST speed before blaming the database.
- mock_plays carries scalar stat columns (score/attempted/correct/max_marks) written
  by /api/submitMock at submit time; /api/leaderboard ranks from them and must NEVER
  go back to fetching every report (the Oct 2026 submit-storm incident). Names are
  stored on play rows (self-healing in attachNames) — never reintroduce per-request
  auth.admin.listUsers pagination. Key indexes: mock_plays ("user",test_id) and
  (test_id,created_at); plays ("user") and (test_uuid); trainer_runs ("user",created_at).
  Backfill tool: scripts/backfill-mock-play-stats.mjs (re-runnable).
- RPC get_mock_results (admin Mock Tests Editor → "Total Submissions") returns score NUMERIC
  (recreated Nov 12 2026: its old bigint result type broke when mock_plays.score became numeric
  Oct 31 → admins saw an empty list). Any SQL function returning mock_plays.score must use
  numeric. health-check "Admin panel" calls it. The editor now shows the saved score.
- mock_plays has NO `data` column. Until Oct 29 2026 submitMock's full insert sent
  `data: miscData`, failed EVERY time, and the fallback silently dropped duration/
  name/attempted/correct/max_marks (only 4 of 447 Oct plays had them; 314 backfilled).
  Never add a field to the play insert without checking the live column list.
- Report entry timing: `at` = seconds on the CURRENT runner timer — on LOCKED mocks
  that timer restarts per section, so `at` is a per-section clock. `ts` (from Oct 29
  2026) = true seconds since test start. ALL time math (result + analytics pages,
  late-wrong / quarter insights) goes through lib/playTiming.computePlayTimes —
  never sort raw `at` across sections again (owner saw VA 3m / total 50m on a 2h mock).
  LOCKED mocks (Nov 1 2026): secTimes = time IN the section (can't leave early): with duration,
  fill sections in order up to their limits; without it, earlier sections = full limit, the last
  answered one = its last answer. Never show 'time until last answer' as section time again.

## Exam-style mock screen (Nov 2026, owner-approved preview → pilot)

components/ExamPlayer.js renders the WHOLE mock (instructions + test) when the test's
config.exam_ui !== false. ROLLED OUT Nov 1 2026 to ALL 183 mocks (exam_ui:true set on every row,
backup health-reports/backup-exam-ui-2026-11-01.json); the code default is ON, so new mocks get it
automatically — set exam_ui:false only to fall back to the old player for one test. Colours =
real exam portal (navy top bar, orange title, blue tabs/strips/Save & Next, light-blue Submit,
shaded green/red/grey/purple palette shapes); ALL popups use IPM Careers gold buttons; NO em
dashes in student text. Real-exam answer rule: only Save & Next / Mark for Review & Next save;
palette click/Previous move without saving (toast warns). misc status 'saved' clears a review
mark. Picture = original female/male drawing (NOT the student's photo, owner directive) from
user_metadata.gender (ProfileGate asks gender; instructions page asks if unknown). Tab switches:
owl popup + count → submit body tab_switches → best-effort update of mock_plays.tab_switches
(sql/add-exam-screen.sql) → result page warning line. Resume: draft now stores section,
remaining seconds, tabs; resumeRemainingRef/skipSectionRestartRef feed the timer effects.
Calculator: built-in mouse-only, fixed top-right (cannot move); is_scientific keeps the iframe.

## Mock list page (components/MockTests.js, Nov 1 2026, owner-approved Option A)

The sideways category tab strip is GONE: exams render as cards in two groups, "Full-length
mocks" and "Previous year papers" (title contains "PYQ"), each with count, "N done", a progress
bar and (demo accounts only) a "1 free" tag. Overall 4 stat tiles stay on top; the chosen exam
shows its own Done / Best / Average / Last score line above its mock rows.

## Mock instructions screen

Students see ONLY the JSX instructions in pages/mock/[slug].js (config.instructions /
instructions2 HTML is NOT rendered). Everything there is derived from the test itself
(Oct 29 2026 fix after NPAT showed "−1"): marking table = insMarkingRows(sections)
(neg 0 honoured, identical sections collapse to "All questions"), SA lines only when
input-type questions exist, navigation/timing text follows config.switch_section,
test name = config.title. Never hardcode marks or section rules there again.

## Monitoring (owner directive Oct 29 2026: "find problems before students do")

- `node scripts/health-check.mjs` — robot student (throwaway healthcheck.robot@example.com,
  created + fully deleted each run; example.com can never receive the result-email trigger)
  exercises login, /api/mockData (enrolled + every free mock as demo + paid stays locked),
  /api/conceptTest + concept save, /api/submitMock + verifies stats columns, result page,
  leaderboard; then data checks (24h plays missing stats, impossible section times via
  lib/playTiming), real-device reports (client_events), and a content audit of every mock
  a student can reach (blank/no-correct/multi-correct/not-4-options/code-in-options/
  leaked key/broken image/course-access gaps — image-only stems are NOT blank).
  Report → health-reports/<date>.md (git-ignored). Exit 1 on any FAIL.
- Runs daily 07:40 IST on GitHub Actions (.github/workflows/health-check.yml; needs repo
  secrets NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY / SUPABASE_SERVICE_KEY);
  a failing run emails the owner. RUN IT after every deploy and after every mock import.
- Real-device reports: lib/reportEvent → POST /api/clientEvent → public.client_events
  (service-role only, RLS on, no policies). Kinds: mock_submit_slow/failed/recovered,
  mock_draft_submitted, mock_load_fallback, concept_load_failed, concept_submit_failed.
- Add a check to health-check.mjs for EVERY new incident class, so it can't recur silently.
- Content audit accepts a 5th option only when it is "No error"/"None of these" (JIPMAT
  papers). Question fetch is batched 8 modules at a time (60 hit statement timeout 57014).
- GitHub's scheduled runs can start hours late (Oct 30: 07:40 IST run started ~14:00 IST).

## Verification endpoints

Admin check: POST /api/isAdmin (auth token). Mock attempt page: pages/mock/[slug].js
(time-window gate only). Leaderboards: /api/leaderboard (canonical re-scoring).
Concept test loader: GET /api/conceptTest?uuid= — service-role read + entitlement
mirror of the levels policy (added Oct 23 2026: the browser-side questions fetch
took ~9s per level under RLS and hung students on "Loading..."). NOTE: enrollments
keys on `email`, not `user`.

## Owner backlog for the IPMAT portal (added Dec 4 2026, "we will come on it later")

Not started; do not build until the owner picks it up. Same features are planned for
CUET by IPM Careers (cuet.ipmcareer.com, plan doc https://claude.ai/artifact/LB1fi7yHNjkWXkPqpWrGPL).
1. Fixed All-India mock calendar: the same paper for everyone on the same day, ranked
   among that day's takers (today only "featured"/window mocks exist, lib/featuredMock.js).
2. Remedial test after each mock: a short test on exactly the chapters the student got
   wrong (today only the redo vault on the Dashboard).
3. Comparison with the top 10 in each mock (today: leaderboard top 10 + "Top 10% average"
   line in analytics; wanted: side-by-side time/accuracy per section vs the top 10).

## Daily RC + hard Weekly DI (Dec 13 2026, owner directive)

- DAILY RC (new): components/DailyRCTrainer.js + dailyRCBank.js (28 original hard passages,
  ~540-700 words, 5 Qs each, mixed genres). One passage a day for everyone: index = days since
  RC_START (Sun 13 Dec 2026) mod bank size. APPEND passages to the END (never reorder) and add
  more before day 29 (10 Jan 2027) or it cycles back to passage 1. Run banks to trainer_runs
  trainer 'daily-rc' (+30 XP, default branch). Shown as the first DSB trainer card and as a
  "Daily RC" Dashboard tile (sessionStorage 'dsb_open' deep-links into the trainer).
  The OLD Daily RC (daily_rc table, /api/generateRC nightly cron) has been dead since 16 Feb 2026:
  the cron is rejected by requireAdmin, and its card only lives in Dashboard.backup.js. Left as is.
- WEEKLY DI: from Mon 14 Dec 2026 the set comes from components/weeklyDIHardBank.js (Very hard /
  Extreme, 5 Qs, options or type-in {type:'input', ans}) in ORDER (weeks since HARD_START_WEEK);
  earlier weeks keep the old 30-set rotation. 8 hard sets so far: add more before Mon 8 Feb
  2027 or it repeats. The old 30 sets live on as a practice archive
  (components/DIPracticeArchive.js, linked from the Weekly DI screen; no saving, no XP). Every hard answer verified by script (tournament set by exhaustive search).
- XP: get_my_xp / get_weekly_xp_leaderboard / get_my_weekly_xp_rank now give weekly-di 40 XP
  (UI always promised +40; SQL fell through to 30). sql/xp-weekly-di-40.sql. Nobody lost XP.

## Bell, phone pop-ups, My Forms, Forms Tracker (Dec 15 2026, owner "go ahead")

- Tables (sql/portal-notifications.sql, service-role only, RLS on / no policies): notifications
  (email null = everyone; form_key + exclude_statuses = reminder hidden from students who marked
  that form filled / not_applying; dedupe_key makes robot alerts idempotent), notification_seen
  (per-student last_seen_at → unread count), push_subscriptions, forms_catalog, student_forms
  (applying / filled / not_applying + optional app_no), app_secrets (VAPID keys: NEVER print).
- Bell: components/NotificationBell.js in layouts/DefaultLayout (fixed top-right: right 16px
  mobile, 64px desktop beside the avatar; Theme/Language/XP chips moved +48px on DESKTOP only).
  APIs: /api/notifications (GET list+unread, POST seen), lib/notify.js.
- Phone/laptop pop-ups WITHOUT an npm package: lib/webPush.js sends empty VAPID-signed pushes,
  public/sw.js fetches /api/push?latest=1&endpoint=… and shows the newest item. lib/pushClient.js
  (enablePush from a click, syncPushIfGranted on load). iPhone needs "Add to Home Screen" first
  (public/manifest.json + apple tags in _document). sw.js has NO fetch handler: never add caching.
- Forms robot: lib/formsSync.js parses the MASTER TABLE (#all-deadlines, data-end ISO deadlines) of
  register.ipmcareer.com/air1commandcenter/forms (read-only: owner edits that page on his other
  device). Runs every 3h via Supabase pg_cron job "forms-robot-3h" (pg_net POST to
  /api/cron/formsSync with x-cron-token = app_secrets.cron_token) and the admin "Sync now".
  NO GitHub workflow: the owner's GitHub token lacks the "workflow" scope, so ANY push that adds or
  edits .github/workflows/* is rejected (Dec 15 2026). Never add workflow files. Alerts: form opens (all colleges), last
  date changes (main IPM forms), deadline 7/3/1 days (main: everyone not marked filled/not
  applying; others: only students marked applying). First ever run seeds silently (done Dec 15:
  34 forms). Tier main = IIM*, IIFT, NMIMS, Symbiosis, Christ; the rest = "More colleges".
  If the page layout changes the parser returns <10 rows and the robot refuses to sync
  (health-check "Forms robot" FAILs when the list is >8h old).
- Student page: components/MyForms.js (slug myforms, nav "My Forms" under Today, /forms deep link).
  Admin: components/FormsTracker.js (slug formstracker, admin nav "Forms Tracker"): per-form
  counts, student list with phone/city, Remind (bell + push to not-yet students), Excel (CSV),
  Send an update (bell + push to everyone), target-year filter. API /api/formsAdmin (requireAdmin).
  Audience = active enrollments + anyone who marked a form.
- Automated alerts do NOT email (Hostinger ~200 mails/hour for the whole domain); the Announcements
  tool remains the email channel.
- Dec 17 2026 check: pg_cron robot ran every 3h OK (200s), 13 forms open, 0 push subscriptions yet,
  12 students opened the bell, 3 students marked forms. My Forms now shows "Last date passed" when the
  AIR 1 page still says "Open now" after data-end (Masters' Union 15 Dec); stat tiles are a 2x2 grid on
  phones. Phone preview harness: outputs/w2/phonepreview.js (renders MyForms/Bell at 390px with live data).
- Dec 17 2026: Sectional Test 3 (test 181, uid b3d406ef…, cat 47) made FREE for everyone (config.public_access true, owner directive). Sectional Test 1 (179) was already free.
