// Moonfling: one page and its share picture, served from a fixed list of files.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const WEB = join(import.meta.dirname, "web");
const FILES: Record<string, string> = { "/og.jpg": "image/jpeg" };
// NASA's photographs of Earth, the Moon and the planets, all public domain.
for (const n of ["earth", "moon", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"]) FILES[`/planets/${n}.jpg`] = "image/jpeg";
const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";

export type Answer = { status: number; type?: string; body?: Buffer | string; headers?: Record<string, string> };

export function answer(method: string, path: string, origin: string): Answer {
  if (method !== "GET" && method !== "HEAD") return { status: 405, type: "text/plain", body: "GET only" };
  if (path === "/") {
    const page = readFileSync(join(WEB, "index.html"), "utf8").replaceAll("/*ORIGIN*/", origin);
    return { status: 200, type: "text/html; charset=utf-8", body: page, headers: { "content-security-policy": CSP, "cache-control": "no-cache" } };
  }
  const type = FILES[path];
  if (type) return { status: 200, type, body: readFileSync(join(WEB, path.slice(1))), headers: { "cache-control": "public, max-age=3600" } };
  return { status: 404, type: "text/plain", body: "Nothing here." };
}

export function serve(port = Number(process.env.PORT ?? 8080)) {
  return createServer((req, res) => {
    const host = (req.headers.host ?? "moon.fly.dev").replace(/[^a-z0-9.:-]/gi, "");
    const proto = host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https";
    const a = answer(req.method ?? "GET", new URL(req.url ?? "/", "http://x").pathname, `${proto}://${host}`);
    res.writeHead(a.status, { "content-type": a.type ?? "text/plain", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer", ...a.headers });
    res.end(req.method === "HEAD" ? undefined : a.body);
  }).listen(port, () => console.log(`moonfling is up on ${port}`));
}

if (import.meta.main) serve();
