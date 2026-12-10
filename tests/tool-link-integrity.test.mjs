import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";

import { TOOL_DEFINITIONS } from "../src/lib/youtube-tools.ts";

const knownGuides = new Set([
  "advertise-business-free-on-youtube", "facebook-vs-youtube-for-business",
  "find-youtube-influencers-for-business", "how-much-does-youtube-pay-per-view",
  "how-to-compare-youtube-agencies", "how-to-create-a-youtube-channel-for-business",
  "how-to-create-youtube-content-calendar", "how-to-get-1000-views-on-youtube",
  "how-to-hire-a-youtube-agency", "how-to-hire-youtube-video-editor",
  "how-to-start-a-youtube-ad-agency", "how-to-start-a-youtube-channel-for-kids",
  "how-to-write-youtube-video-brief", "talent-agencies-for-new-youtubers",
  "vimeo-vs-youtube-for-business", "when-to-hire-a-youtube-agency",
  "youtube-ads-agency-cost", "youtube-agency", "youtube-agency-for-small-creators",
  "youtube-channel-management-agency-cost", "youtube-for-business",
  "youtube-script-structure-for-business", "youtube-seo", "youtube-shorts-for-business",
]);

test("every tool links to two different, real guide slugs", () => {
  assert.equal(TOOL_DEFINITIONS.length, 9);
  for (const tool of TOOL_DEFINITIONS) {
    assert.ok(tool.supportingGuide, tool.slug);
    const paths = [tool.relatedGuide.href, tool.supportingGuide.href];
    assert.notEqual(paths[0], paths[1], tool.slug);
    for (const path of paths) {
      assert.ok(path.startsWith("/guides/"), path);
      assert.ok(knownGuides.has(path.slice("/guides/".length)), path);
    }
    assert.ok(tool.supportingGuide.reason.length >= 30, tool.slug);
  }
});

test("tool pages expose metadata, JSON-LD and crawlable contextual links", () => {
  const source = readFileSync(new URL("../src/app/(marketing)/tool/[slug]/page.tsx",import.meta.url),"utf8");
  for (const text of ["WebApplication", "faqJsonLd(faqs)", "breadcrumbJsonLd", "supportingGuide.href", "tool.relatedGuide.href", "generateStaticParams"]) {
    assert.ok(source.includes(text), text);
  }
});

test("tool directory and all nine tools are included in sitemap generation", () => {
  const sitemap = readFileSync(new URL("../src/lib/sitemap.ts",import.meta.url),"utf8");
  assert.ok(sitemap.includes('path: "/tools"'));
  assert.ok(sitemap.includes('path: `/tool/${tool.slug}`'));
});
