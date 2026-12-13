// ============================================================
// Daily RC (Dec 2026, owner directive): one hard reading-
// comprehension passage a day, five questions, the same passage
// for every student in India that day. Lives in the DSB trainer
// lineup (DSBChallenge.js) and is linked from the Dashboard.
//
// Flow mirrors Weekly DI: intro → passage + 5 MCQs (no feedback
// until submit) → scored review with explanations → run banked to
// trainer_runs (trainer: "daily-rc", score = correct count). One
// attempt a day; after that the page reopens in read-only review.
//
// Rotation: days since RC_START index into dailyRCBank.js, so a
// passage appended to the END of the bank never changes what an
// earlier day showed. The OLD Daily RC (daily_rc table, nightly AI
// generator) stays in the repo untouched; this does not read it.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, XCircle } from "lucide-react";
import RC_PASSAGES from "./dailyRCBank";
import { supabase } from "@/utils/supabaseClient";
import { saveRunWithReport } from "@/lib/trainerReport";

export const RC_XP = 30; // get_my_xp: trainer runs other than quiz/sos/weekly-di earn 30
export const RC_MINUTES = 12;

// Local-date day number (same convention as Weekly DI / Gulp).
export function rcDayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}
export const RC_START = rcDayNumber(new Date(2026, 11, 13)); // Sun 13 Dec 2026 = passage 1
export function rcIndexForDay(day, n) {
  if (!n) return 0;
  const d = Math.floor(day) - RC_START;
  return ((d % n) + n) % n;
}
export function startOfTodayISO(date = new Date()) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export default function DailyRCTrainer({ userData, onExit }) {
  const rc = RC_PASSAGES[rcIndexForDay(rcDayNumber(), RC_PASSAGES.length)];
  const [phase, setPhase] = useState("loading"); // loading | intro | run | done
  const [picked, setPicked] = useState({}); // qIndex -> option index
  const [banked, setBanked] = useState(null); // today's saved run (review mode)
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(null);

  // ── Already banked today? → read-only review ──────────────────
  useEffect(() => {
    let alive = true;
    (async () => {
      if (!userData?.email) {
        setPhase("intro");
        return;
      }
      const { data } = await supabase
        .from("trainer_runs")
        .select("id, created_at, score, details")
        .eq("user", userData.email)
        .eq("trainer", "daily-rc")
        .gte("created_at", startOfTodayISO())
        .order("created_at", { ascending: false })
        .limit(1);
      if (!alive) return;
      if (data?.length) {
        const row = data[0];
        const report = row.details?.report || null;
        setBanked({ score: row.score });
        if (report?.rc_id === rc.id && Array.isArray(report.items)) {
          const p = {};
          report.items.forEach((it) => {
            if (it && it.picked != null) p[it.i] = it.picked;
          });
          setPicked(p);
        }
        setElapsed(report?.seconds || 0);
        setPhase("done");
      } else {
        setPhase("intro");
      }
    })();
    return () => {
      alive = false;
    };
  }, [userData?.email, rc.id]);

  const total = rc.questions.length;
  const answered = rc.questions.filter((_, i) => picked[i] != null).length;
  const rightCount = rc.questions.reduce((n, qq, i) => n + (picked[i] === qq.a ? 1 : 0), 0);

  const begin = () => {
    startRef.current = Date.now();
    setPhase("run");
  };

  const submit = async () => {
    const secs = startRef.current ? Math.round((Date.now() - startRef.current) / 1000) : 0;
    setElapsed(secs);
    setPhase("done");
    if (userData?.email && !banked) {
      await saveRunWithReport({
        email: userData.email,
        trainer: "daily-rc",
        score: rightCount,
        details: { rc_id: rc.id, seconds: secs },
        report: {
          v: 1,
          day: rcDayNumber(),
          rc_id: rc.id,
          score: rightCount,
          seconds: secs,
          items: rc.questions.map((_, i) => ({ i, picked: picked[i] ?? null })),
        },
      });
      setBanked({ score: rightCount });
    }
  };

  // ── All hooks above this line — early returns start here ──
  const card = { background: "var(--c-surface)", border: "1px solid var(--c-border-faint)", borderRadius: 16, boxShadow: "var(--c-shadow-xs)" };
  const kicker = { fontSize: 12, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--c-brand-gold)" };
  const goldBtn = { background: "var(--c-mock-banner-btn-bg)", color: "var(--c-mock-banner-btn-fg)", fontWeight: 600, fontSize: 13.5, borderRadius: 999, padding: "11px 26px", border: "none", cursor: "pointer", fontFamily: "inherit" };
  const wrap = (children) => (
    <div className="w-full flex flex-col overflow-y-auto pr-0 md:pr-4" style={{ color: "var(--c-text-primary)", textAlign: "left" }}>
      <div className="mt-10 mb-16 max-w-[760px]">
        <button type="button" onClick={onExit} className="inline-flex items-center gap-1.5 mb-4" style={{ background: "none", border: "none", cursor: "pointer", color: "var(--c-text-tertiary)", fontSize: 13, fontWeight: 600, padding: 0, fontFamily: "inherit" }}>
          <ArrowLeft size={15} /> Back
        </button>
        {children}
      </div>
    </div>
  );
  const Passage = () => (
    <div className="rounded-[12px] p-4 md:p-5" style={{ background: "var(--c-surface-muted, var(--c-bg))", border: "1px solid var(--c-border-faint)" }}>
      {rc.paras.map((p, i) => (
        <p key={i} style={{ fontSize: 14.5, lineHeight: 1.8, color: "var(--c-text-primary)", margin: i ? "12px 0 0" : 0 }}>
          {p}
        </p>
      ))}
    </div>
  );
  const Meta = () => (
    <div className="inline-flex items-center gap-2 mb-3" style={kicker}>
      <BookOpen size={15} /> Daily RC · {rc.genre} · Hard
    </div>
  );

  if (phase === "loading") {
    return wrap(
      <div className="p-6" style={card}>
        <span style={{ fontSize: 13.5, color: "var(--c-text-tertiary)" }}>Loading today's passage…</span>
      </div>
    );
  }

  if (phase === "intro") {
    return wrap(
      <div className="p-6 md:p-7" style={card}>
        <Meta />
        <h2 className="ds-display" style={{ fontSize: 26 }}>{rc.title}</h2>
        <p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--c-text-secondary)", marginTop: 10 }}>
          Today's passage is a hard one, the same for every student in India. Read it once, carefully, then answer all {total} questions.
          Expect close options: inference, tone, the author's assumption, strengthen or weaken. No feedback until you submit.
        </p>
        <ul style={{ fontSize: 13.5, lineHeight: 1.9, color: "var(--c-text-secondary)", marginTop: 10, paddingLeft: 18 }}>
          <li>Aim to finish in about {RC_MINUTES} minutes.</li>
          <li>One attempt a day. After that this page shows your review with explanations.</li>
          <li>A banked run earns <b style={{ color: "var(--c-brand-gold)" }}>+{RC_XP} XP</b>. A new passage arrives at midnight.</li>
        </ul>
        <button type="button" onClick={begin} className="mt-5 inline-flex items-center gap-2" style={goldBtn}>
          Start today's RC <ArrowRight size={15} />
        </button>
      </div>
    );
  }

  if (phase === "run") {
    return wrap(
      <div className="p-6 md:p-7" style={card}>
        <Meta />
        <h2 className="ds-display" style={{ fontSize: 22, marginBottom: 12 }}>{rc.title}</h2>
        <Passage />
        {rc.questions.map((qq, i) => (
          <div key={i} className="mt-6">
            <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.6 }}>
              <span style={{ color: "var(--c-text-tertiary)", marginRight: 8 }}>Q{i + 1}.</span>
              {qq.q}
            </div>
            <div className="grid gap-2 mt-3">
              {qq.o.map((opt, oi) => {
                const on = picked[i] === oi;
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => setPicked((p) => ({ ...p, [i]: oi }))}
                    style={{ textAlign: "left", fontSize: 13.5, lineHeight: 1.55, padding: "10px 14px", borderRadius: 12, cursor: "pointer", fontFamily: "inherit", border: on ? "1.5px solid var(--c-brand-gold)" : "1px solid var(--c-border-faint)", background: on ? "var(--c-brand-gold-tint)" : "var(--c-surface)", color: "var(--c-text-primary)", fontWeight: on ? 600 : 400 }}
                  >
                    {String.fromCharCode(65 + oi)}. {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        <div className="mt-8 flex items-center gap-4">
          <button type="button" onClick={submit} disabled={answered < total} style={{ ...goldBtn, ...(answered < total ? { background: "var(--c-surface-sunken, var(--c-surface-muted))", color: "var(--c-text-tertiary)", cursor: "not-allowed" } : {}) }}>
            Submit all {total}
          </button>
          {answered < total && <span style={{ fontSize: 12.5, color: "var(--c-text-tertiary)" }}>{answered}/{total} answered</span>}
        </div>
      </div>
    );
  }

  // ── Done / today's review ─────────────────────────────────────
  const hasPicks = Object.keys(picked).length > 0;
  const score = hasPicks ? rightCount : banked?.score ?? 0;
  return wrap(
    <div className="p-6 md:p-7" style={card}>
      <div style={{ ...kicker, marginBottom: 8 }}>Daily RC banked</div>
      <h2 className="ds-display" style={{ fontSize: 26 }}>
        {rc.title}: <span className="ds-grad-text">{score}/{total}</span>
      </h2>
      <div style={{ fontSize: 13.5, color: "var(--c-text-secondary)", marginTop: 6 }}>
        +{RC_XP} XP earned{elapsed ? <> · finished in {Math.floor(elapsed / 60)}m {elapsed % 60}s</> : null}. A new passage arrives at midnight.
      </div>
      <div className="mt-5">
        <Passage />
      </div>
      {rc.questions.map((qq, i) => {
        const my = picked[i];
        const right = my === qq.a;
        return (
          <div key={i} className="mt-5 rounded-[12px] p-4" style={{ border: "1px solid var(--c-border-faint)", background: "var(--c-surface)" }}>
            <div className="flex items-start gap-2" style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.6 }}>
              {hasPicks && (right ? <CheckCircle2 size={17} style={{ color: "var(--c-success)", marginTop: 3, flexShrink: 0 }} /> : <XCircle size={17} style={{ color: "var(--c-danger)", marginTop: 3, flexShrink: 0 }} />)}
              <span>
                <span style={{ color: "var(--c-text-tertiary)", marginRight: 6 }}>Q{i + 1}.</span>
                {qq.q}
              </span>
            </div>
            <div style={{ fontSize: 13, marginTop: 8, lineHeight: 1.7, color: "var(--c-text-secondary)" }}>
              {hasPicks && my != null && !right && (
                <div>
                  Your answer: <b style={{ color: "var(--c-danger)" }}>{String.fromCharCode(65 + my)}. {qq.o[my]}</b>
                </div>
              )}
              <div>
                Correct answer: <b style={{ color: "var(--c-success)" }}>{String.fromCharCode(65 + qq.a)}. {qq.o[qq.a]}</b>
              </div>
              <div style={{ marginTop: 4 }}>{qq.e}</div>
            </div>
          </div>
        );
      })}
      <button type="button" onClick={onExit} className="mt-6 inline-flex items-center gap-2" style={goldBtn}>
        Back to missions <ArrowRight size={15} />
      </button>
    </div>
  );
}
