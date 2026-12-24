// Words For You Worker: serves the static site and stores gifts for short links.
// POST /api/gift        body = packed gift text  -> { id }
// GET  /api/gift/<id>   -> packed gift text
const ID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
function makeId() {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  return [...bytes].map(b => ID_CHARS[b % ID_CHARS.length]).join('');
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/gift' && request.method === 'POST') {
      const packed = (await request.text()).trim();
      // Packed gifts are base64url and start with the WF header (V0Y...).
      if (!/^V0Y[\w-]{100,200000}$/.test(packed)) return new Response('Bad gift', { status: 400 });
      let id = makeId();
      while (await env.GIFTS.get(id)) id = makeId();
      await env.GIFTS.put(id, packed, { expirationTtl: 60 * 60 * 24 * 365 });
      return Response.json({ id });
    }
    const match = url.pathname.match(/^\/api\/gift\/([\w-]{6,32})$/);
    if (match && request.method === 'GET') {
      const packed = await env.GIFTS.get(match[1]);
      if (!packed) return new Response('Not found', { status: 404 });
      return new Response(packed, { headers: { 'content-type': 'text/plain', 'cache-control': 'public, max-age=86400' } });
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(request);
  }
};
