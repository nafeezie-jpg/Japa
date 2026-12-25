// My Quran: gives the game a reciter's whole-surah recording and the timing of every ayah,
// so a portion plays as one continuous recitation.
// It uses the official Quran Foundation Content API (OAuth2 client credentials).
// Secrets to set in Supabase (Edge Functions > Secrets):
//   QF_CLIENT_ID      the Client ID from dev-console.quran.foundation
//   QF_CLIENT_SECRET  the Client Secret (never put this in the website)
//   QF_ENV            "production" (all 114 surahs) or "prelive" (test keys, surahs 1 and 2 only)
// Deploy with "Verify JWT" turned OFF (the game calls it without a login).
// Calls:
//   /functions/v1/quran-timing?reciters=1                       the reciters below that have ayah timings
//   /functions/v1/quran-timing?reciter=alafasy&chapter=1..114   one surah's recording and timings ("7" and "3" also work)
//   /functions/v1/quran-timing?tajweed=1&chapter=1..114         one surah's Uthmani text with tajweed markup
// Quran Foundation terms: content may be kept at most 1 week, so responses are cached for 6 days at most.

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "apikey, authorization, content-type" };
const UA = "MyQuran/1.0 (+https://nowyouhavelanded.com/quran/)";
const ENV = (Deno.env.get("QF_ENV") ?? "production").toLowerCase() === "prelive" ? "prelive" : "production";
const TOKEN_URL = ENV === "prelive" ? "https://prelive-oauth2.quran.foundation/oauth2/token" : "https://oauth2.quran.foundation/oauth2/token";
const API = (ENV === "prelive" ? "https://apis-prelive.quran.foundation" : "https://apis.quran.foundation") + "/content/api/v4";
const ID = Deno.env.get("QF_CLIENT_ID") ?? "";
const SECRET = Deno.env.get("QF_CLIENT_SECRET") ?? "";

// the reciters the game offers, found in the Quran Foundation list by name (plain Murattal style preferred)
const RECITERS: { key: string; name: string; match: RegExp }[] = [
  { key: "alafasy", name: "Mishary Alafasy", match: /afas/i },
  { key: "sudais", name: "Abdur-Rahman As-Sudais", match: /sudais/i },
  { key: "abdulbasit", name: "Abdul Basit Abdus-Samad", match: /bas[ei]t/i },
  { key: "husary", name: "Mahmoud Khalil Al-Husary", match: /husa?ry/i },
  { key: "minshawi", name: "Mohamed Siddiq Al-Minshawi", match: /minsh/i },
  { key: "shuraim", name: "Saud Al-Shuraim", match: /shur(a|ay)i?m/i },
  { key: "shatri", name: "Abu Bakr Al-Shatri", match: /shat(i)?ri/i },
  { key: "rifai", name: "Hani Ar-Rifai", match: /rifa/i },
];
const LEGACY: Record<string, string> = { "7": "alafasy", "3": "sudais" };

const json = (body: unknown, status = 200, cache = false) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json", ...(cache ? { "Cache-Control": "public, max-age=518400" } : {}) } });

// the access token lasts an hour; keep it and fetch a new one a minute before it ends
let token = "", tokenUntil = 0, tokenScope = "";
async function getToken(fresh = false): Promise<string> {
  if (!fresh && token && Date.now() < tokenUntil) return token;
  // older apps hold the broad "content" scope; newer ones hold granular scopes, so ask for text and audio together, then audio alone
  for (const scope of ["content", "content.quran.read content.audio.read", "content.quran.read", "content.audio.read"]) {
    const r = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Authorization": "Basic " + btoa(`${ID}:${SECRET}`), "User-Agent": UA },
      body: new URLSearchParams({ grant_type: "client_credentials", scope }),
    });
    if (r.ok) {
      const j = await r.json();
      token = j.access_token;
      tokenScope = j.scope ?? scope;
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
    if (!r.ok) throw new Error(`api ${r.status} on ${path.split("?")[0]} (token scope: ${tokenScope}) ${(await r.text()).slice(0, 160)}`);
    return r.json();
  }
  throw new Error("api 401");
}

let list: any[] | null = null;
async function reciterId(key: string): Promise<number> {
  const want = RECITERS.find((r) => r.key === key);
  if (!want) throw new Error("unknown reciter");
  if (!list) list = (await qf("/resources/chapter_reciters?language=en")).reciters ?? [];
  const match = list!.filter((r) => want.match.test(`${r.name} ${r.translated_name?.name ?? ""}`));
  if (!match.length) throw new Error("reciter not found");
  match.sort((a, b) => Number(!!a.beta) - Number(!!b.beta) || Number(!/murattal/i.test(a.style?.name ?? "")) - Number(!/murattal/i.test(b.style?.name ?? "")));
  return match[0].id;
}
async function chapter(key: string, n: number) {
  const rid = await reciterId(key);
  let f = (await qf(`/chapter_recitations/${rid}/${n}?segments=false`)).audio_file;
  if (!f?.timestamps?.length) f = (await qf(`/chapter_recitations/${rid}/${n}?segments=true`)).audio_file;
  return f;
}

// which of the reciters really have ayah timings (checked once on Al-Fatiha, then remembered)
let available: { key: string; name: string }[] | null = null;
async function availableReciters() {
  if (available) return available;
  const out: { key: string; name: string }[] = [];
  for (const r of RECITERS) {
    try { const f = await chapter(r.key, 1); if (f?.audio_url && f?.timestamps?.length) out.push({ key: r.key, name: r.name }); } catch (_) { /* not offered */ }
  }
  if (out.length) available = out;
  return out;
}

// a surah's verses with tajweed markup, 50 per page (the API maximum)
async function tajweed(n: number) {
  const out: [number, string][] = [];
  for (let page = 1; page <= 10; page++) {
    const j = await qf(`/verses/by_chapter/${n}?fields=text_uthmani_tajweed&words=false&per_page=50&page=${page}`);
    for (const v of j.verses ?? []) out.push([v.verse_number, v.text_uthmani_tajweed ?? ""]);
    if (!j.pagination?.next_page) break;
  }
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (!ID || !SECRET) return json({ error: "QF_CLIENT_ID and QF_CLIENT_SECRET are not set" }, 500);
  const u = new URL(req.url);
  try {
    if (u.searchParams.get("reciters")) return json({ env: ENV, reciters: await availableReciters() }, 200, true);
    if (u.searchParams.get("tajweed")) {
      const n = Number(u.searchParams.get("chapter"));
      if (!Number.isInteger(n) || n < 1 || n > 114) return json({ error: "bad request" }, 400);
      const verses = await tajweed(n);
      if (!verses.length) return json({ error: "no text" }, 404);
      return json({ env: ENV, chapter: n, verses }, 200, true);
    }
    let key = (u.searchParams.get("reciter") ?? "").toLowerCase();
    key = LEGACY[key] ?? key;
    const n = Number(u.searchParams.get("chapter"));
    if (!RECITERS.some((r) => r.key === key) || !Number.isInteger(n) || n < 1 || n > 114) return json({ error: "bad request" }, 400);
    const f = await chapter(key, n);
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
