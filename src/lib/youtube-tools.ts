// Pure client/server-safe calculator functions. All costs in USD; estimates, not market data.
export const TOOL_SLUGS = [
  "youtube-agency-cost-calculator",
  "youtube-ads-budget-calculator",
  "video-production-cost-calculator",
  "youtube-earnings-calculator",
  "youtube-sponsorship-rate-calculator",
  "youtube-agency-readiness-assessment",
  "youtube-script-duration-calculator",
  "youtube-content-calendar-generator",
  "youtube-agency-comparison-tool",
] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];
export type Field = { id: string; label: string; unit?: string; hint: string; min: number; max: number; step?: number; defaultValue: number };
export type ToolDefinition = {
  slug: ToolSlug;
  title: string;
  shortName: string;
  description: string;
  category: "Costs" | "Revenue" | "Planning";
  fields: readonly Field[];
  relatedGuide: { href: string; label: string };
  supportingGuide?: { href: string; label: string; reason: string };
};
export type Result = { headline: string; value: number; unit: "usd" | "score"; rows: { label: string; value: number; unit?: "usd" | "number" }[]; explanation: string; warning: string };
const money = (x: number) => Math.round(x * 100) / 100;
const bound = (v: number, min: number, max: number) => Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : min;
export const TOOL_DEFINITIONS: readonly ToolDefinition[] = [
  {
    slug: "youtube-script-duration-calculator",
    title: "YouTube Script Word Count & Duration Calculator",
    shortName: "Script Duration",
    description: "Paste your script for accurate word counts and estimated narration length at your chosen speaking speed.",
    category: "Planning",
    relatedGuide: { href: "/guides/youtube-script-structure-for-business", label: "Read our practical YouTube scripting guide" },
    supportingGuide: {"href":"/guides/how-to-write-youtube-video-brief","label":"Create a clear production brief","reason":"Include the actual target duration and approvals in the editor handoff."},
    fields: [],
  },
  {
    slug: "youtube-content-calendar-generator",
    title: "YouTube Content Calendar Generator",
    shortName: "Content Calendar",
    description: "Create a dated 30–90 day YouTube publishing plan from your niche and topics, then edit and export the schedule.",
    category: "Planning",
    relatedGuide: { href: "/guides/youtube-for-business", label: "Plan your YouTube business strategy" },
    supportingGuide: {"href":"/guides/how-to-create-youtube-content-calendar","label":"How to build and review a content calendar","reason":"Learn how to choose topics and manage publication deadlines."},
    fields: [],
  },
  {
    slug: "youtube-agency-comparison-tool",
    title: "YouTube Agency Comparison Scorecard",
    shortName: "Agency Comparison",
    description: "Compare real agency proposals using consistent weighted criteria, deliverables, fees and a downloadable scorecard.",
    category: "Planning",
    relatedGuide: { href: "/guides/how-to-hire-a-youtube-agency", label: "Learn how to evaluate and hire a YouTube agency" },
    supportingGuide: {"href":"/guides/how-to-compare-youtube-agencies","label":"Agency comparison checklist and scorecard guide","reason":"Evaluate fees, evidence, account ownership and deliverable differences."},
    fields: [],
  },
  {
    slug: "youtube-agency-cost-calculator",
    title: "YouTube Agency Cost Calculator",
    shortName: "Agency Cost",
    description: "Compare a monthly channel-management quote with production costs, one-time onboarding and a multi-month commitment.",
    category: "Costs",
    relatedGuide: { href: "/guides/youtube-channel-management-agency-cost", label: "Read the full agency pricing guide" },
    supportingGuide: {"href":"/guides/how-to-compare-youtube-agencies","label":"Compare agency proposals on the same scope","reason":"Check what each quoted retainer actually includes."},
    fields: [
      { id: "monthlyFee", label: "Monthly management fee", unit: "$", hint: "The agency's actual quoted retainer; use zero when it is included in the production price.", min: 0, max: 1000000, step: 50, defaultValue: 1200 },
      { id: "videos", label: "Long videos per month", hint: "Number of long videos you plan to receive monthly.", min: 0, max: 500, step: 1, defaultValue: 4 },
      { id: "edit", label: "Editing per long video", unit: "$", hint: "Set this to zero when editing is already in the agency retainer.", min: 0, max: 1000000, step: 10, defaultValue: 100 },
      { id: "thumbnail", label: "Thumbnails per long video", unit: "$", hint: "Use zero if design is included elsewhere.", min: 0, max: 100000, step: 5, defaultValue: 25 },
      { id: "setup", label: "One-time onboarding cost", unit: "$", hint: "Channel audit, strategy setup, or other upfront charges.", min: 0, max: 1000000, step: 50, defaultValue: 300 },
      { id: "months", label: "Contract length (months)", hint: "Use the minimum commitment in the actual proposal.", min: 1, max: 36, step: 1, defaultValue: 3 },
    ],
  },
  {
    slug: "youtube-ads-budget-calculator",
    title: "YouTube Ads Budget Calculator",
    shortName: "Ads Budget",
    description: "Plan total cash needs for a Google Ads campaign by separating ad spend, management, setup, and illustrative CPM-based reach.",
    category: "Costs",
    relatedGuide: { href: "/guides/youtube-ads-agency-cost", label: "Understand YouTube advertising agency fees" },
    supportingGuide: {"href":"/guides/how-to-start-a-youtube-ad-agency","label":"Understand the agency's campaign workflow","reason":"See how tracking, account access and client reporting affect scope."},
    fields: [
      { id: "dailySpend", label: "Daily advertising budget", unit: "$", hint: "Amount spent with the advertising platform each day.", min: 0, max: 1000000, step: 5, defaultValue: 30 },
      { id: "days", label: "Campaign days", hint: "Actual duration, not necessarily a full calendar month.", min: 1, max: 365, step: 1, defaultValue: 30 },
      { id: "management", label: "Management fee for this campaign", unit: "$", hint: "Agency or freelancer fee applicable to this exact period.", min: 0, max: 1000000, step: 50, defaultValue: 400 },
      { id: "creative", label: "Video creative production cost", unit: "$", hint: "Scripting, recording or editing charged for the campaign.", min: 0, max: 1000000, step: 25, defaultValue: 200 },
      { id: "cpm", label: "Assumed CPM (per 1,000 impressions)", unit: "$", hint: "Hypothetical CPM only. Replace with your actual platform forecast.", min: 0.01, max: 1000, step: 0.25, defaultValue: 8 },
    ],
  },
  {
    slug: "video-production-cost-calculator",
    title: "YouTube Video Production Cost Calculator",
    shortName: "Production Cost",
    description: "Calculate per-video and monthly production costs across writing, voiceover, editing, thumbnails, tools and revision contingency.",
    category: "Costs",
    relatedGuide: { href: "/guides/youtube-script-structure-for-business", label: "Use a practical YouTube video script template" },
    supportingGuide: {"href":"/guides/how-to-hire-youtube-video-editor","label":"Hire and test a video editor","reason":"Compare real editing quotes and define acceptance criteria."},
    fields: [
      { id: "count", label: "Videos per month", hint: "Number of finished videos delivered, including revisions.", min: 1, max: 500, step: 1, defaultValue: 8 },
      { id: "script", label: "Scriptwriting per video", unit: "$", hint: "Your freelancer quote or internal allocation.", min: 0, max: 100000, step: 5, defaultValue: 25 },
      { id: "voice", label: "Voiceover per video", unit: "$", hint: "Narration, recording or licensed voice production.", min: 0, max: 100000, step: 5, defaultValue: 15 },
      { id: "editing", label: "Editing per video", unit: "$", hint: "Editor or external production quote.", min: 0, max: 100000, step: 10, defaultValue: 65 },
      { id: "thumb", label: "Thumbnail per video", unit: "$", hint: "Designer quote or your own allocated cost.", min: 0, max: 100000, step: 5, defaultValue: 15 },
      { id: "software", label: "Monthly software and subscriptions", unit: "$", hint: "Only the portion used for this content operation.", min: 0, max: 100000, step: 5, defaultValue: 35 },
      { id: "buffer", label: "Revisions and contingency", unit: "%", hint: "Percentage added to variable production costs.", min: 0, max: 100, step: 1, defaultValue: 10 },
    ],
  },
  {
    slug: "youtube-earnings-calculator",
    title: "YouTube Earnings Calculator",
    shortName: "Earnings",
    description: "Estimate potential long-form and Shorts revenue using your own assumed RPM rather than unverified universal payout averages.",
    category: "Revenue",
    relatedGuide: { href: "/guides/how-much-does-youtube-pay-per-view", label: "Learn the difference between RPM and CPM" },
    supportingGuide: {"href":"/guides/youtube-for-business","label":"Evaluate YouTube beyond creator ad revenue","reason":"For a business, leads and customer education may matter more than RPM."},
    fields: [
      { id: "longViews", label: "Long-form video views", hint: "Views in the time period you want to estimate.", min: 0, max: 10000000000, step: 1000, defaultValue: 100000 },
      { id: "longRpm", label: "Assumed long-form RPM", unit: "$", hint: "Creator revenue per 1,000 views; ideally use your YouTube Studio report.", min: 0, max: 1000, step: 0.25, defaultValue: 3 },
      { id: "shortViews", label: "YouTube Shorts views", hint: "Shorts views during the same time period.", min: 0, max: 10000000000, step: 1000, defaultValue: 200000 },
      { id: "shortRpm", label: "Assumed Shorts RPM", unit: "$", hint: "Your own assumed Shorts RPM; different from long-form RPM.", min: 0, max: 1000, step: 0.01, defaultValue: 0.05 },
    ],
  },
  {
    slug: "youtube-sponsorship-rate-calculator",
    title: "YouTube Sponsorship Rate Calculator",
    shortName: "Sponsorship Rate",
    description: "Build a transparent sponsorship quote from expected views, a proposed sponsor CPM, placements, usage rights and management commission.",
    category: "Revenue",
    relatedGuide: { href: "/guides/find-youtube-influencers-for-business", label: "Learn how to evaluate YouTube creators" },
    supportingGuide: {"href":"/guides/talent-agencies-for-new-youtubers","label":"Review creator representation contracts","reason":"Check which payments are commissionable and who owns usage rights."},
    fields: [
      { id: "views", label: "Expected views per sponsored video", hint: "Use median recent views of comparable videos instead of subscriber count.", min: 0, max: 1000000000, step: 1000, defaultValue: 25000 },
      { id: "cpm", label: "Proposed sponsorship CPM", unit: "$", hint: "Negotiation assumption, not a published market benchmark.", min: 0, max: 10000, step: 5, defaultValue: 30 },
      { id: "placements", label: "Number of sponsored placements", hint: "How many videos or integrations are actually contracted.", min: 1, max: 100, step: 1, defaultValue: 1 },
      { id: "rights", label: "Usage rights premium", unit: "%", hint: "Proposed increase for reuse in ads or other channels. Do not grant rights silently.", min: 0, max: 500, step: 5, defaultValue: 0 },
      { id: "commission", label: "Manager or agency commission", unit: "%", hint: "Percent deducted from your gross fee under your agreement.", min: 0, max: 100, step: 5, defaultValue: 0 },
    ],
  },
  {
    slug: "youtube-agency-readiness-assessment",
    title: "YouTube Agency Readiness Assessment",
    shortName: "Agency Readiness",
    description: "Score whether you are prepared to hire a channel manager or would benefit more from a specialist or an in-house process.",
    category: "Planning",
    relatedGuide: { href: "/guides/when-to-hire-a-youtube-agency", label: "See the full hiring readiness guide" },
    supportingGuide: {"href":"/guides/how-to-compare-youtube-agencies","label":"Compare candidates when you are ready","reason":"Use an evidence-based shortlisting worksheet and documented criteria."},
    fields: [
      { id: "goal", label: "Business objective clarity (0–4)", hint: "0=no objective; 4=clear conversion or audience objective.", min: 0, max: 4, step: 1, defaultValue: 2 },
      { id: "workflow", label: "Current production workflow (0–4)", hint: "0=no workflow; 4=consistent, documented production.", min: 0, max: 4, step: 1, defaultValue: 2 },
      { id: "tracking", label: "Measurement readiness (0–4)", hint: "0=no performance tracking; 4=reliable analytics and outcomes.", min: 0, max: 4, step: 1, defaultValue: 1 },
      { id: "budget", label: "Sustainable budget (0–4)", hint: "0=no secured budget; 4=can fund a pilot without relying on instant returns.", min: 0, max: 4, step: 1, defaultValue: 2 },
      { id: "brief", label: "Quality of your agency brief (0–4)", hint: "0=no scope; 4=deliverables, responsibilities and timelines written down.", min: 0, max: 4, step: 1, defaultValue: 1 },
    ],
  },
];
export const getTool = (slug: string) => TOOL_DEFINITIONS.find((tool) => tool.slug === slug);
export function calculateTool(slug: ToolSlug, raw: Record<string, number>): Result {
  const tool = getTool(slug);
  if (!tool) throw new Error("Unknown tool");
  const v: Record<string, number> = {};
  for (const f of tool.fields) v[f.id] = bound(Number(raw[f.id] ?? f.defaultValue), f.min, f.max);
  switch (slug) {
    case "youtube-script-duration-calculator":
    case "youtube-content-calendar-generator":
    case "youtube-agency-comparison-tool":
      throw new Error("Use the dedicated interactive tool interface for this workflow");
    case "youtube-agency-cost-calculator": {
      const recurring = v.monthlyFee + v.videos * (v.edit + v.thumbnail);
      const total = recurring * v.months + v.setup;
      return { headline: "Total contract budget", value: money(total), unit: "usd", rows: [
        { label: "Monthly recurring cost", value: money(recurring) },
        { label: "One-time onboarding", value: v.setup },
        { label: "Average cost per month incl. setup", value: money(total / v.months) },
        { label: "Allocated cost per long video", value: v.videos ? money(recurring / v.videos) : 0 },
      ], explanation: "The allocated per-video figure divides the entire recurring cost by long videos; it is not a standalone editing price.", warning: "Quote-based planning only. Do not double-count services bundled into the retainer. Taxes, paid ads and extra revisions are excluded." };
    }
    case "youtube-ads-budget-calculator": {
      const spend = v.dailySpend * v.days;
      const total = spend + v.management + v.creative;
      return { headline: "Total campaign cash budget", value: money(total), unit: "usd", rows: [
        { label: "Advertising platform spend", value: money(spend) },
        { label: "Agency or freelance management", value: v.management },
        { label: "Creative production", value: v.creative },
        { label: "Illustrative ad impressions (CPM)", value: Math.floor(spend / v.cpm * 1000), unit: "number" },
      ], explanation: "Illustrative impressions = advertising spend ÷ assumed CPM × 1,000. Impressions are not views, leads or sales.", warning: "The CPM is your planning assumption, not a live Google Ads forecast. Real delivery, tax, fees and results will vary." };
    }
    case "video-production-cost-calculator": {
      const variable = v.count * (v.script + v.voice + v.editing + v.thumb);
      const contingency = variable * v.buffer / 100;
      const total = variable + contingency + v.software;
      return { headline: "Estimated monthly production cost", value: money(total), unit: "usd", rows: [
        { label: "Direct production services", value: money(variable) },
        { label: "Revision buffer", value: money(contingency) },
        { label: "Monthly software", value: v.software },
        { label: "Effective cost per video", value: money(total / v.count) },
      ], explanation: "Cost per video includes the allocated monthly software bill and your revision reserve.", warning: "Input your own real quotes. Excludes tax, equipment depreciation and owner time unless already included in a field." };
    }
    case "youtube-earnings-calculator": {
      const long = v.longViews / 1000 * v.longRpm;
      const shorts = v.shortViews / 1000 * v.shortRpm;
      return { headline: "Illustrative creator revenue", value: money(long + shorts), unit: "usd", rows: [
        { label: "Long-form estimate", value: money(long) },
        { label: "Shorts estimate", value: money(shorts) },
        { label: "Total views entered", value: v.longViews + v.shortViews, unit: "number" },
      ], explanation: "Revenue = long-form views ÷ 1,000 × long-form RPM plus Shorts views ÷ 1,000 × Shorts RPM.", warning: "Requires applicable monetization eligibility and participation. Values are not guaranteed payouts; use historical YouTube Studio RPM when available." };
    }
    case "youtube-sponsorship-rate-calculator": {
      const base = v.views / 1000 * v.cpm * v.placements;
      const rightsPremium = base * v.rights / 100;
      const gross = base + rightsPremium;
      const commission = gross * v.commission / 100;
      return { headline: "Illustrative gross sponsorship quote", value: money(gross), unit: "usd", rows: [
        { label: "Base proposed fee", value: money(base) },
        { label: "Optional usage rights premium", value: money(rightsPremium) },
        { label: "Manager or agency deduction", value: money(commission) },
        { label: "Illustrative creator net before tax", value: money(gross - commission) },
      ], explanation: "This is a proposal-building formula, not a measurement of market rates or sponsor return on investment.", warning: "Negotiate deliverables, exclusivity, licensing term, rights and disclosure obligations separately; actual prices can vary substantially." };
    }
    case "youtube-agency-readiness-assessment": {
      const total = v.goal + v.workflow + v.tracking + v.budget + v.brief;
      const headline = total >= 16 ? "Ready to compare agency pilots" : total >= 10 ? "Consider a limited specialist trial" : "Build your internal foundation first";
      return { headline, value: total, unit: "score", rows: [
        { label: "Goal clarity", value: v.goal, unit: "number" },
        { label: "Workflow", value: v.workflow, unit: "number" },
        { label: "Measurement", value: v.tracking, unit: "number" },
        { label: "Budget readiness", value: v.budget, unit: "number" },
        { label: "Brief completeness", value: v.brief, unit: "number" },
      ], explanation: "Equal-weight scoring: 5 questions × 0–4 points = 0–20. Under 10: foundation first; 10–15: narrow trial; 16–20: compare pilot proposals.", warning: "This is a planning self-assessment, not a validated business diagnostic. A high score does not guarantee better results with an agency." };
    }
  }
}
