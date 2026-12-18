import { getStore } from "@netlify/blobs";
export default async (req) => {
  const k = new URL(req.url).searchParams.get("k") || "";
  if (!/^[\w-]{4,40}$/.test(k)) return new Response("Kod noto'g'ri", { status: 400 });
  const s = getStore("smartteach");
  if (req.method === "PUT") {
    const b = await req.text();
    if (b.length > 500000) return new Response("Hajm katta", { status: 413 });
    await s.set(k, b);
    return Response.json({ ok: true });
  }
  return new Response((await s.get(k)) || "{}", { headers: { "content-type": "application/json" } });
};
export const config = { path: "/api/sync" };
