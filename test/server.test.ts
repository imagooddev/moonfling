import { test } from "node:test";
import assert from "node:assert/strict";
import { answer } from "../server.ts";

test("the page is served with its own address in the share picture", () => {
  const a = answer("GET", "/", "https://moon.fly.dev");
  assert.equal(a.status, 200);
  assert.match(String(a.body), /content="https:\/\/moon\.fly\.dev\/og\.jpg"/);
  assert.doesNotMatch(String(a.body), /\/\*ORIGIN\*\//);
  assert.match(a.headers?.["content-security-policy"] ?? "", /default-src 'none'/);
});

test("the share picture is a JPEG", () => {
  const a = answer("GET", "/og.jpg", "https://x");
  assert.equal(a.type, "image/jpeg");
  assert.deepEqual([...(a.body as Buffer).subarray(0, 2)], [0xff, 0xd8]);
});

test("nothing else is served", () => {
  for (const path of ["/.env", "/server.ts", "/web/index.html", "/../server.ts", "/index.html"]) assert.equal(answer("GET", path, "https://x").status, 404, path);
  assert.equal(answer("POST", "/", "https://x").status, 405);
});

test("the page makes no request to anywhere else", () => {
  const page = String(answer("GET", "/", "https://x").body).replaceAll("http://www.w3.org/2000/svg", "");
  // Two addresses leave the page, each only when pressed: X's own post box, and MoonPay's site from the footer.
  const share = "https://x.com/intent/post?text=", site = 'href="https://www.moonpay.com/"';
  assert.equal(page.split(share).length, 2);
  assert.equal(page.split(site).length, 2);
  assert.doesNotMatch(page.replace(/https:\/\/x\/og\.jpg/g, "").replace(share, "").replace(site, ""), /https?:\/\//);
});
