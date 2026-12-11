// When Google Analytics may load (src/lib/analytics.ts, src/lib/track.ts) and whether the site
// may be indexed (src/lib/indexing.ts).
import assert from "node:assert/strict";
import { test } from "node:test";

import { gaId } from "../src/lib/analytics.ts";
import { indexingAllowed, noindexHeaders, robotsRules } from "../src/lib/indexing.ts";
import { hasSession, shouldLoadGa } from "../src/lib/track.ts";

const ID = "G-E6X061VCPX";
const SESSION = "sb-lkpmdqybxkhirlsqhffs-auth-token";

test("GA: the correct property ID is always used on production, regardless of env settings", () => {
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: ID, VERCEL_ENV: "production" }), ID);
  assert.equal(
    gaId({ NEXT_PUBLIC_GA_ID: ID, VERCEL_ENV: "production", ALLOW_INDEXING: "false" }),
    ID,
  );
  assert.equal(
    gaId({ NEXT_PUBLIC_GA_ID: ID, VERCEL_ENV: "preview", ALLOW_INDEXING: "true" }),
    null,
  );
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: ID }), null); // localhost
  assert.equal(gaId({ VERCEL_ENV: "production" }), ID);
});

test("GA: wrong or malicious env setting cannot redirect traffic", () => {
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: "UA-1234-1", VERCEL_ENV: "production" }), ID);
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: "G-OTHERSITE", VERCEL_ENV: "production" }), ID);
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: "G-x');alert(1)//", VERCEL_ENV: "production" }), ID);
});

test("GA: signed in = no GA, on any page", () => {
  for (const cookie of [
    `${SESSION}=base64-abc`,
    `theme=dark; ${SESSION}.0=base64-abc; ${SESSION}.1=def`,
  ]) {
    assert.equal(hasSession(cookie), true, cookie);
    assert.equal(shouldLoadGa({ pathname: "/", cookie }), false, cookie);
    assert.equal(shouldLoadGa({ pathname: "/youtube-ads-agencies", cookie }), false, cookie);
  }
});

test("GA: signed out on a public page = GA may load", () => {
  assert.equal(shouldLoadGa({ pathname: "/", cookie: "" }), true);
  assert.equal(shouldLoadGa({ pathname: "/agency/goat-agency", cookie: "_ga=GA1.1.1" }), true);
  // The sign-in flow's code verifier alone isn't a session.
  assert.equal(hasSession(`${SESSION}-code-verifier=x`), false);
});

test("GA: never on private routes, signed in or not", () => {
  for (const pathname of [
    "/admin",
    "/dashboard/x",
    "/login",
    "/claim/goat-agency",
    "/auth/callback",
  ])
    assert.equal(shouldLoadGa({ pathname, cookie: "" }), false, pathname);
  assert.equal(shouldLoadGa({ pathname: "/claims-guide", cookie: "" }), true);
});

test("indexing: on in Production (ALLOW_INDEXING=false turns it off); previews and dev blocked", () => {
  assert.equal(indexingAllowed({ VERCEL_ENV: "production" }), true);
  assert.equal(indexingAllowed({ VERCEL_ENV: "production", ALLOW_INDEXING: "false" }), false);
  for (const env of [undefined, "preview", "development"])
    assert.equal(indexingAllowed({ VERCEL_ENV: env }), false, String(env));
  assert.equal(indexingAllowed({ VERCEL_ENV: "preview", ALLOW_INDEXING: "true" }), true);
  for (const v of ["", "1", "TRUE"])
    assert.equal(indexingAllowed({ VERCEL_ENV: "preview", ALLOW_INDEXING: v }), false, String(v));
});

test("indexing off: every response says noindex; on: no extra header", () => {
  assert.deepEqual(noindexHeaders(false), [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]);
  assert.deepEqual(noindexHeaders(true), []);
});

test("robots.txt: blocks everything with no sitemap until launch, normal rules after", () => {
  const sitemap = "https://ytagencies.com/sitemap.xml";
  const off = robotsRules(false, sitemap);
  assert.deepEqual(off, { rules: { userAgent: "*", disallow: "/" } });
  assert.equal("sitemap" in off, false);

  const on = robotsRules(true, sitemap);
  assert.equal(on.sitemap, sitemap);
  const [everyone, ai] = on.rules;
  assert.equal(everyone.userAgent, "*");
  assert.ok(everyone.allow.includes("/"));
  for (const path of ["/admin", "/api", "/auth", "/login", "/*?"])
    assert.ok(everyone.disallow.includes(path), path);
  // The old directory's pages stay crawlable, so search engines see their 410 and drop them.
  for (const path of ["/dashboard", "/claim"]) assert.ok(!everyone.disallow.includes(path), path);
  // AI crawlers named and allowed, with the same private paths kept out.
  for (const bot of [
    "GPTBot",
    "OAI-SearchBot",
    "ClaudeBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
  ])
    assert.ok(ai.userAgent.includes(bot), bot);
  assert.deepEqual(ai.disallow, everyone.disallow);
  assert.deepEqual(ai.allow, everyone.allow);
});

test("gaId does not depend on pasted env values", () => {
  assert.equal(
    gaId({ NEXT_PUBLIC_GA_ID: " G-ABC123XYZ\n", VERCEL_ENV: "production" }),
    "G-ABC123XYZ",
  );
  assert.equal(gaId({ NEXT_PUBLIC_GA_ID: "123456789", VERCEL_ENV: "production" }), ID);
});

test("GA component loads the supported gtag.js and handles consented SPA page views", async () => {
  const { readFileSync } = await import("node:fs");
  const c = readFileSync(new URL("../src/components/analytics.tsx", import.meta.url), "utf8");
  assert.ok(c.includes("googletagmanager.com/gtag/js?id="));
  assert.ok(!c.includes("googletagmanager.com/gtm.js?id="));
  assert.ok(c.includes("send_page_view:false"));
  assert.ok(c.includes('gtag?.("event", "page_view"'));
  assert.ok(c.includes("!consentGranted"));
  assert.ok(c.includes("onReady={() => setTagReady(true)}"));
});
