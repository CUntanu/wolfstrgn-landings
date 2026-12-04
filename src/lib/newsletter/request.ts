type Outcome = "confirmed" | "pending" | "unavailable";
type Options = {
  configured: boolean;
  human: () => Promise<boolean>;
  save: (email: string) => Promise<Outcome>;
};

const json = (status: number, result: string) =>
  Response.json({result}, {status, headers: {"Cache-Control": "no-store"}});

async function readLimited(request: Request) {
  if (Number(request.headers.get("content-length")) > 2048 || !request.body) return null;
  const reader = request.body.getReader();
  const dec = new TextDecoder("utf-8", {fatal: true});
  let size = 0, body = "";
  try {
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) {
        await reader.cancel();
        return null;
      }
      body += dec.decode(value, {stream: true});
    }
    return JSON.parse(body + dec.decode()) as unknown;
  } finally { reader.releaseLock(); }
}

export async function handleSignup(request: Request, options: Options) {
  try {
    const origin = request.headers.get("origin");
    const referrer = request.headers.get("referer");
    const host = request.headers.get("host");
    const site = request.headers.get("sec-fetch-site");
    const source = origin ?? referrer;
    if ((site && site !== "same-origin") || (source && new URL(source).host !== host) ||
        (!source && site !== "same-origin")) {
      return json(403, "verification");
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type") ?? "")) return json(415, "invalid");
    let payload: unknown;
    try { payload = await readLimited(request); } catch { return json(400, "invalid"); }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return json(400, "invalid");
    const {email: raw, consent, website} = payload as Record<string, unknown>;
    if (website !== "") return json(403, "verification");
    const email = typeof raw === "string" ? raw.trim().toLowerCase() : "";
    if (consent !== true || email.length > 254 || !/^[a-z0-9._+%-]{1,64}@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) {
      return json(400, "invalid");
    }
    if (!options.configured) return json(503, "unavailable");
    if (!await options.human()) return json(403, "verification");
    const outcome = await options.save(email);
    if (outcome === "confirmed") return json(200, "confirmed");
    if (outcome === "pending") return json(409, "pending");
    return json(503, "unavailable");
  } catch {
    // Don't log emails, Shopify credentials or upstream response bodies.
    return json(503, "unavailable");
  }
}
