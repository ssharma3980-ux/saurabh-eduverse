// Supabase Edge Function: ai-tutor  (Socratic tutor using the Google Gemini API)
// The Gemini key is read from the secret GEMINI_API_KEY. It is never sent to the browser.
// Deploy:  supabase secrets set GEMINI_API_KEY=...   then   supabase functions deploy ai-tutor
// NOTE: written for the Supabase + Gemini REST APIs but not yet run against a live project.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const anon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const gKey = Deno.env.get("GEMINI_API_KEY");
    const model = Deno.env.get("GEMINI_MODEL") || "gemini-2.0-flash"; // change if Google retires this model
    if (!gKey) return json({ error: "not_configured" }, 503);

    // act as the signed-in user, so row-level security applies
    const sb = createClient(url, anon, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
    const { data: u } = await sb.auth.getUser();
    if (!u?.user) return json({ error: "Please sign in" }, 401);

    const b = await req.json();
    const classId = String(b.class_id ?? "");
    const topic = String(b.topic ?? "").slice(0, 200);
    const cls = String(b.cls ?? "").slice(0, 20);
    const subject = String(b.subject ?? "").slice(0, 60);
    const history = Array.isArray(b.history) ? b.history.slice(-8) : [];
    const message = String(b.message ?? "").slice(0, 1500);
    if (!message) return json({ error: "Empty question" }, 400);

    // only an active student of that class may use the tutor
    const { data: m } = await sb.from("members").select("id").eq("class_id", classId).eq("student_id", u.user.id).eq("removed", false).maybeSingle();
    if (!m) return json({ error: "Not in this class" }, 403);

    const system =
      `You are a friendly Socratic tutor for a CBSE/NCERT ${cls} student studying ${subject}. ` +
      `Topic: ${topic || "general"}. NEVER give the final answer or the full solution. ` +
      `Ask one short guiding question at a time and give a small step-by-step hint so the student thinks. ` +
      `Stay within the NCERT syllabus for this class. Use simple English (a Hindi word is fine if it helps). ` +
      `Keep replies under 90 words. If asked to do homework or a test for them, politely refuse and guide instead.`;

    const contents = [
      ...history.map((h: { role: string; text: string }) => ({
        role: h.role === "model" ? "model" : "user",
        parts: [{ text: String(h.text ?? "").slice(0, 1500) }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": gKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 300 },
      }),
    });
    if (!r.ok) return json({ error: "AI service error " + r.status }, 502);
    const d = await r.json();
    const text = d?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("") ?? "";

    // log the topic for the teacher dashboard
    await sb.from("activity").insert({
      class_id: classId, member_id: m.id, student_id: u.user.id, kind: "tutor", label: topic || message.slice(0, 80), minutes: 0,
    });
    return json({ reply: text || "Let's think step by step. What do you already know about this?" });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
