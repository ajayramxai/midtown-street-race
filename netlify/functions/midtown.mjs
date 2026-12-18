// Midtown Street Race — online leaderboard.
// GET  /api/midtown?id=<player id>  → top 10 for followers, money and fastest race, plus your own ranks
// POST /api/midtown  {id,name,followers,cash,best} → saves your latest stats (one entry per device)
import { getStore } from "@netlify/blobs";

const BAD = /(fuck|shit|bitch|cunt|dick|cock|pussy|nigg|fag|slut|whore|rape|porn|sex|nazi|hitler|chutiya|madarchod|bhenchod|behenchod|bhosdi|gandu|randi|lund|lavda|lauda)/i;
const MAX_PLAYERS = 5000;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

export function cleanName(raw) {
  const n = String(raw || "").replace(/[^\p{L}\p{N} ._-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14);
  if (n.length < 2) return null;
  if (BAD.test(n.replace(/[ ._-]/g, ""))) return null;
  return n;
}
const int = (v, lo, hi) => { const x = Math.floor(Number(v)); return Number.isFinite(x) && x >= lo && x <= hi ? x : null; };

export function applyScore(players, body, now = Date.now()) {
  const id = String(body.id || "");
  if (!/^[a-z0-9]{10,32}$/.test(id)) return { err: "bad_id" };
  const name = cleanName(body.name);
  if (!name) return { err: "bad_name" };
  const key = name.toLowerCase();
  for (const [pid, p] of Object.entries(players)) if (pid !== id && p.n.toLowerCase() === key) return { err: "name_taken" };
  const followers = int(body.followers, 0, 2_000_000) ?? 0;
  const cash = int(body.cash, 0, 50_000_000) ?? 0;
  const best = int(body.best, 0, 3_600_000);            // ms for 3 laps; 0 = no race yet
  const prev = players[id];
  if (prev && now - prev.u < 8000 && prev.n === name) return { ok: true, throttled: true };
  players[id] = {
    n: name,
    f: followers,
    c: cash,
    t: best && best >= 55_000 ? Math.min(best, prev && prev.t ? prev.t : Infinity) : (prev ? prev.t || 0 : 0),
    u: now,
  };
  const ids = Object.keys(players);
  if (ids.length > MAX_PLAYERS) {
    ids.sort((a, b) => players[a].f - players[b].f || players[a].u - players[b].u);
    for (const old of ids.slice(0, ids.length - MAX_PLAYERS)) if (old !== id) delete players[old];
  }
  return { ok: true };
}

export function boards(players, me) {
  const all = Object.entries(players).map(([id, p]) => ({ id, ...p }));
  const row = p => ({ name: p.n, you: p.id === me });
  const rank = (list, val) => { const i = list.findIndex(p => p.id === me); return i < 0 ? null : { rank: i + 1, of: list.length, value: val(list[i]) }; };
  const f = all.filter(p => p.f > 0).sort((a, b) => b.f - a.f || a.u - b.u);
  const c = all.filter(p => p.c > 0).sort((a, b) => b.c - a.c || a.u - b.u);
  const t = all.filter(p => p.t > 0).sort((a, b) => a.t - b.t || a.u - b.u);
  return {
    players: all.length,
    followers: f.slice(0, 10).map(p => ({ ...row(p), value: p.f })),
    cash: c.slice(0, 10).map(p => ({ ...row(p), value: p.c })),
    race: t.slice(0, 10).map(p => ({ ...row(p), value: p.t })),
    me: me ? { followers: rank(f, p => p.f), cash: rank(c, p => p.c), race: rank(t, p => p.t) } : null,
  };
}

export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  const store = getStore({ name: "midtown-street-race", consistency: "strong" });
  const players = (await store.get("players", { type: "json" })) || {};
  const url = new URL(req.url);
  if (req.method === "GET") return json(boards(players, url.searchParams.get("id") || ""));
  if (req.method === "POST") {
    let body;
    try { body = JSON.parse(await req.text()); } catch { return json({ err: "bad_json" }, 400); }
    const r = applyScore(players, body);
    if (r.err) return json(r, r.err === "name_taken" ? 409 : 400);
    if (!r.throttled) await store.setJSON("players", players);
    return json({ ok: true, ...boards(players, String(body.id)) });
  }
  return json({ err: "method" }, 405);
};

export const config = { path: "/api/midtown" };
