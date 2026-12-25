// My Quran: hands the game the timing of every ayah in a reciter's whole-surah recording,
// so a portion can play as one continuous recitation. It asks Quran.com's audio service and
// passes the answer on with headers that let nowyouhavelanded.com read it.
// Deploy with "Verify JWT" turned OFF (the game calls it without a login).
const ALLOWED = new Set(["7", "3"]); // 7 = Mishary Alafasy, 3 = Abdur-Rahman As-Sudais
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "apikey, authorization, content-type" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  const u = new URL(req.url);
  const reciter = u.searchParams.get("reciter") ?? "";
  const chapter = Number(u.searchParams.get("chapter"));
  if (!ALLOWED.has(reciter) || !Number.isInteger(chapter) || chapter < 1 || chapter > 114) {
    return new Response(JSON.stringify({ error: "bad request" }), { status: 400, headers: { ...CORS, "Content-Type": "application/json" } });
  }
  const r = await fetch(`https://api.qurancdn.com/api/qdc/audio/reciters/${reciter}/audio_files?chapter=${chapter}&segments=false`);
  if (!r.ok) return new Response(JSON.stringify({ error: "upstream " + r.status }), { status: 502, headers: { ...CORS, "Content-Type": "application/json" } });
  const j = await r.json();
  const f = j?.audio_files?.[0];
  const out = {
    audio_files: f ? [{
      audio_url: f.audio_url,
      verse_timings: (f.verse_timings ?? []).map((v: { verse_key: string; timestamp_from: number; timestamp_to: number }) =>
        ({ verse_key: v.verse_key, timestamp_from: v.timestamp_from, timestamp_to: v.timestamp_to })),
    }] : [],
  };
  return new Response(JSON.stringify(out), {
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "public, max-age=604800" },
  });
});
