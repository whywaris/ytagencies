import agencyCost from "./tool-articles/youtube-agency-cost-calculator";
import adsBudget from "./tool-articles/youtube-ads-budget-calculator";
import productionCost from "./tool-articles/video-production-cost-calculator";
import earnings from "./tool-articles/youtube-earnings-calculator";
import sponsorship from "./tool-articles/youtube-sponsorship-rate-calculator";
import readiness from "./tool-articles/youtube-agency-readiness-assessment";
import scriptDuration from "./tool-articles/youtube-script-duration-calculator";
import calendar from "./tool-articles/youtube-content-calendar-generator";
import comparison from "./tool-articles/youtube-agency-comparison-tool";
import type { ToolSlug } from "./youtube-tools";

export type ToolArticle = {
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
};

export const TOOL_ARTICLES: Record<ToolSlug, ToolArticle> = {
  "youtube-agency-cost-calculator": agencyCost,
  "youtube-ads-budget-calculator": adsBudget,
  "video-production-cost-calculator": productionCost,
  "youtube-earnings-calculator": earnings,
  "youtube-sponsorship-rate-calculator": sponsorship,
  "youtube-agency-readiness-assessment": readiness,
  "youtube-script-duration-calculator": scriptDuration,
  "youtube-content-calendar-generator": calendar,
  "youtube-agency-comparison-tool": comparison,
};

export function articleWordCount(article: ToolArticle) {
  const text = [
    ...article.intro,
    ...article.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ...article.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(" ");
  return text.trim().split(/\s+/).filter(Boolean).length;
}
