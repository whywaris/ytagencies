import assert from "node:assert/strict";
import { test } from "node:test";

import { prePublishChecks } from "../src/lib/guide-template.ts";

const ready = {
  categoryId: "category",
  categorySlug: "hiring",
  excerpt: "A practical guide to choosing an agency.",
  coverPath: "guides/cover.webp",
  coverAlt: "YouTube agency contract",
  seoDescription: "Agency hiring walkthrough",
  pricesCheckedOn: null,
  hasText: true,
  authorId: "author",
  keyTakeaways: 4,
  imagesWithoutAlt: 0,
  placeholders: 0,
  templateBlanks: 0,
};

test("complete article passes editorial checks", () => {
  assert.deepEqual(prePublishChecks(ready), []);
});

test("author and takeaways are recommendations, not publication blockers", () => {
  const checks = prePublishChecks({ ...ready, authorId: null, keyTakeaways: 0 });
  assert.deepEqual(checks.map((c) => c.key), ["author", "takeaways"]);
  assert.ok(checks.every((c) => !c.blocking));
});

test("missing category or unsafe image accessibility still blocks publishing", () => {
  const checks = prePublishChecks({ ...ready, categoryId: null, imagesWithoutAlt: 1 });
  assert.deepEqual(checks.filter((c) => c.blocking).map((c) => c.key), ["category", "image-alt"]);
});

test("price-check date is required for Alternatives guides", () => {
  const checks = prePublishChecks({ ...ready, categorySlug: "alternatives" });
  assert.ok(checks.some((c) => c.key === "prices" && c.blocking));
});
