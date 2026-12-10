import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { calculateTool, TOOL_DEFINITIONS, TOOL_SLUGS } from "../src/lib/youtube-tools.ts";

const defaults = (slug) => {
  const tool = TOOL_DEFINITIONS.find((t) => t.slug === slug);
  return Object.fromEntries(tool.fields.map((field) => [field.id, field.defaultValue]));
};
const calc = (slug, overrides = {}) => calculateTool(slug, { ...defaults(slug), ...overrides });

test("nine unique tools have valid input definitions", () => {
  assert.equal(TOOL_DEFINITIONS.length, 9);
  assert.deepEqual(TOOL_DEFINITIONS.map((t) => t.slug).sort(), [...TOOL_SLUGS].sort());
  for (const tool of TOOL_DEFINITIONS) {
    assert.ok(tool.fields.length >= 4 || ["youtube-script-duration-calculator", "youtube-content-calendar-generator", "youtube-agency-comparison-tool"].includes(tool.slug));
    const names = new Set();
    for (const field of tool.fields) {
      assert.ok(field.min <= field.defaultValue && field.defaultValue <= field.max);
      assert.ok(!names.has(field.id));
      names.add(field.id);
    }
  }
});
test("agency cost includes retainer, variable deliverables, setup and commitment", () => {
  const r = calc("youtube-agency-cost-calculator");
  assert.equal(r.value, 5400);
  assert.equal(r.rows[0].value, 1700);
  assert.equal(r.rows[2].value, 1800);
});
test("ads budget separates spend from management and production", () => {
  const r = calc("youtube-ads-budget-calculator");
  assert.equal(r.value, 1500);
  assert.equal(r.rows[0].value, 900);
  assert.equal(r.rows[3].value, 112500);
});
test("production pricing includes variable contingency, then fixed tools", () => {
  const r = calc("video-production-cost-calculator");
  assert.equal(r.value, 1091);
  assert.equal(r.rows[3].value, 136.38);
});
test("creator revenue sums separate long-form and Shorts RPM", () => {
  const r = calc("youtube-earnings-calculator");
  assert.equal(r.value, 310);
});
test("sponsorship fee and net commission are transparently separated", () => {
  const r = calc("youtube-sponsorship-rate-calculator", { rights: 20, commission: 10 });
  assert.equal(r.value, 900);
  assert.equal(r.rows[3].value, 810);
});
test("agency readiness thresholds are consistent with twenty-point score", () => {
  assert.equal(calc("youtube-agency-readiness-assessment").value, 8);
  assert.match(calc("youtube-agency-readiness-assessment").headline, /foundation/);
  assert.match(calc("youtube-agency-readiness-assessment", { goal: 4, workflow: 4, tracking: 4, budget: 4, brief: 4 }).headline, /Ready/);
});
test("bad numbers are bounded, and results stay finite", () => {
  for (const tool of TOOL_DEFINITIONS.filter(t => t.fields.length)) {
    const values = Object.fromEntries(tool.fields.map((f) => [f.id, Number.POSITIVE_INFINITY]));
    const r = calculateTool(tool.slug, values);
    assert.ok(Number.isFinite(r.value), tool.slug);
    assert.ok(r.rows.every((row) => Number.isFinite(row.value)), tool.slug);
  }
  const zero = calc("youtube-agency-cost-calculator", { videos: 0 });
  assert.equal(zero.rows[3].value, 0);
});
test("all nine pages have genuinely long explanations and FAQs", () => {
  for (const slug of TOOL_SLUGS) {
    const src = readFileSync(new URL(`../src/lib/tool-articles/${slug}.ts`, import.meta.url), "utf8");
    const match = src.match(/const article: ToolArticle = ([\s\S]*?);\s*export default article;/);
    assert.ok(match, `Article is present for ${slug}`);
    const article = JSON.parse(match[1]);
    const text = [...article.intro, ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]), ...article.faqs.flatMap((f) => [f.question, f.answer])].join(" ");
    const wordCount = text.trim().split(/\s+/).length;
    assert.ok(wordCount >= 800, `${slug} has only ${wordCount} words`);
    assert.ok(article.sections.length >= 7, `${slug} needs thorough sections`);
    assert.ok(article.faqs.length >= 5, `${slug} needs meaningful FAQs`);
  }
});
