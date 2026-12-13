// ============================================================
// GET /api/playQuestions?uid=<plays.uid> — the questions behind a
// CONCEPT-test result (result page + analytics page).
//
// Why (2026-12-14): both pages read `questions` in the browser. That
// per-row RLS check statement-times-out (Supabase logs: 19 × 500 on
// /rest/v1/questions in one day), the page got no data and students sat
// on "Loading your analytics…" for days. Same root cause as the mock
// result fix (/api/resultData, 2026-11-04) and the concept test loader
// (/api/conceptTest, 2026-10-23). This route reads with the service role
// and serves only the play's OWNER (plays.user = email) or an admin.
// 200 { questions } | 400 | 401 | 403 | 404 | 5xx { error }
// ============================================================

import { getAuthUser, isAdminEmail } from "@/lib/apiAuth";
import { serversupabase } from "@/utils/supabaseClient";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const uid = String(req.query.uid || "").trim();
  if (!uid) return res.status(400).json({ error: "uid is required" });

  // start the play lookup while the login is being checked
  const playP = serversupabase.from("plays").select("user,test_uuid").eq("uid", uid).limit(1);
  const user = await getAuthUser(req);
  if (!user) return res.status(401).json({ error: "Sign in required" });

  try {
    const { data, error } = await playP;
    if (error) throw new Error(error.message);
    const play = data && data[0];
    if (!play) return res.status(404).json({ error: "Result not found" });
    const own = String(play.user || "").toLowerCase() === String(user.email || "").toLowerCase();
    const admin = own ? false : await isAdminEmail(user.email).catch(() => false);
    if (!own && !admin) return res.status(403).json({ error: "Not your result" });

    const { data: lv, error: lvErr } = await serversupabase.from("levels").select("id").eq("uuid", play.test_uuid).limit(1);
    if (lvErr) throw new Error(lvErr.message);
    const level = lv && lv[0];
    if (!level) return res.status(404).json({ error: "Test not found" });

    const { data: qs, error: qErr } = await serversupabase
      .from("questions")
      .select("*")
      .eq("parent", level.id)
      .order("seq", { ascending: true });
    if (qErr) throw new Error(qErr.message);
    return res.status(200).json({ questions: qs || [] });
  } catch (e) {
    return res.status(500).json({ error: e.message || "Could not load questions" });
  }
}
