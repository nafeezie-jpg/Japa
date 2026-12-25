// My Quran: gives the game a reciter's whole-surah recording and the timing of every ayah,
// so a portion plays as one continuous recitation.
// It uses the official Quran Foundation Content API (OAuth2 client credentials).
// Secrets to set in Supabase (Edge Functions > Secrets):
//   QF_CLIENT_ID      the Client ID from dev-console.quran.foundation
//   QF_CLIENT_SECRET  the Client Secret (never put this in the website)
//   QF_ENV            "production" (all 114 surahs) or "prelive" (test keys, surahs 1 and 2 only)
// Deploy with "Verify JWT" turned OFF (the game calls it without a login).
// Call: /functions/v1/quran-timing?reciter=alafasy|sudais&chapter=1..114  (7 and 3 are accepted too)

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "apikey, authorization, content-type" };
const UA = "MyQuran/1.0 (+https://nowyouhavelanded.com/quran/)";
const ENV = (Deno.env.get("QF_ENV") ?? "production").toLowerCase() === "prelive" ? "prelive" : "production";
const TOKEN_URL = ENV === "prelive" ? "https://prelive-oauth2.quran.foundation/oauth2/token" : "https://oauth2.quran.foundation/oauth2/token";
const API = (ENV === "prelive" ? "https://apis-prelive.quran.foundation" : "https://apis.quran.foundation") + "/content/api/v4";
const ID = Deno.env.get("QF_CLIENT_ID") ?? "";
const SECRET = Deno.env.get("QF_CLIENT_SECRET") ?? "";

const json = (body: unknown, status = 200, cache = false) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json", ...(cache ? { "Cache-Control": "public, max-age=604800" } : {}) } });

// the access token lasts an hour; keep it and fetch a new one a minute before it ends
let token = "", tokenUntil = 0;
async function getToken(fresh = false): Promise<string> {
  if (!fresh && token && Date.now() < tokenUntil) return token;
  for (const scope of ["content", "content.audio.read"]) {
    const r = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Authorization": "Basic " + btoa(`${ID}:${SECRET}`), "User-Agent": UA },
      body: new URLSearchParams({ grant_type: "client_credentials", scope }),
    });
    if (r.ok) {
      const j = await r.json();
      token = j.access_token;
      tokenUntil = Date.now() + Math.max(60, (j.expires_in ?? 3600) - 60) * 1000;
      return token;
    }
  }
  throw new Error("token");
}
async function qf(path: string): Promise<any> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const r = await fetch(API + path, { headers: { "x-auth-token": await getToken(attempt > 0), "x-client-id": ID, "User-Agent": UA } });
    if (r.status === 401 && attempt === 0) continue;
    if (!r.ok) throw new Error(`api ${r.status}`);
    return r.json();
  }
  throw new Error("api 401");
}

// find each reciter's chapter-reciter id by name (prefer the plain Murattal style)
const WANT: Record<string, RegExp> = { alafasy: /afas/i, sudais: /sudais/i };
let reciters: any[] | null = null;
async function reciterId(name: string): Promise<number> {
  if (!reciters) reciters = (await qf("/resources/chapter_reciters?language=en")).reciters ?? [];
  const match = reciters!.filter((r) => WANT[name].test(`${r.name} ${r.translated_name?.name ?? ""}`));
  if (!match.length) throw new Error("reciter not found");
  match.sort((a, b) => Number(!!a.beta) - Number(!!b.beta) || Number(!/murattal/i.test(a.style?.name ?? "")) - Number(!/murattal/i.test(b.style?.name ?? "")));
  return match[0].id;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const u = new URL(req.url);
  let reciter = (u.searchParams.get("reciter") ?? "").toLowerCase();
  if (reciter === "7") reciter = "alafasy";
  if (reciter === "3") reciter = "sudais";
  const chapter = Number(u.searchParams.get("chapter"));
  if (!WANT[reciter] || !Number.isInteger(chapter) || chapter < 1 || chapter > 114) return json({ error: "bad request" }, 400);
  if (!ID || !SECRET) return json({ error: "QF_CLIENT_ID and QF_CLIENT_SECRET are not set" }, 500);
  try {
    const rid = await reciterId(reciter);
    let f = (await qf(`/chapter_recitations/${rid}/${chapter}?segments=false`)).audio_file;
    if (!f?.timestamps?.length) f = (await qf(`/chapter_recitations/${rid}/${chapter}?segments=true`)).audio_file;
    if (!f?.audio_url || !f?.timestamps?.length) return json({ error: "no timing for this surah" }, 404);
    return json({
      env: ENV,
      audio_files: [{
        audio_url: f.audio_url,
        verse_timings: f.timestamps.map((t: any) => ({ verse_key: t.verse_key, timestamp_from: t.timestamp_from, timestamp_to: t.timestamp_to })),
      }],
    }, 200, true);
  } catch (e) {
    return json({ error: String((e as Error).message ?? e) }, 502);
  }
});
