// Deterministic, browser-safe utilities for three free interactive creator tools.
export function scriptStats(script: string, wordsPerMinute: number, targetMinutes: number) {
  const words = (script.trim().match(/[^\s]+/gu) ?? []).length;
  const wpm = Math.min(250, Math.max(80, Number.isFinite(wordsPerMinute) ? wordsPerMinute : 140));
  const target = Math.min(120, Math.max(1, Number.isFinite(targetMinutes) ? targetMinutes : 8));
  const seconds = Math.round((words / wpm) * 60);
  const targetWords = Math.round(wpm * target);
  return {
    words,
    characters: script.length,
    seconds,
    minutes: Math.floor(seconds / 60),
    remainderSeconds: seconds % 60,
    targetWords,
    difference: words - targetWords,
    wpm,
    targetMinutes: target,
  };
}
export type CalendarItem = { date: string; day: string; title: string; format: string; stage: string };
export function makeCalendar(opts: { start: string; weeks: number; weekly: number; niche: string; topics: string; format: string }): CalendarItem[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(opts.start)) return [];
  const date = new Date(opts.start + "T12:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== opts.start) return [];
  const weeks = Math.min(13, Math.max(1, Math.trunc(opts.weeks)));
  const weekly = Math.min(7, Math.max(1, Math.trunc(opts.weekly)));
  const topics = opts.topics.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).slice(0, 100);
  const niche = opts.niche.trim().slice(0, 100) || "your audience";
  const formats = opts.format === "mixed" ? ["Long-form guide", "Short", "Practical tutorial"] : [opts.format === "shorts" ? "Short" : "Long-form guide"];
  const angles = ["Common mistakes", "Step-by-step tutorial", "Beginner questions", "Cost breakdown", "Comparison", "Checklist", "Case-study plan", "Troubleshooting"];
  const result: CalendarItem[] = [];
  for (let week = 0; week < weeks; week++) {
    for (let slot = 0; slot < weekly; slot++) {
      const offset = week * 7 + Math.floor(slot * 7 / weekly);
      const when = new Date(date.getTime() + offset * 86_400_000);
      const topic = topics.length ? topics[(week * weekly + slot) % topics.length] : niche;
      result.push({
        date: when.toISOString().slice(0, 10),
        day: when.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
        title: topics.length ? `${topic} — ${angles[(week * weekly + slot) % angles.length]}` : `${angles[(week * weekly + slot) % angles.length]} for ${niche}`,
        format: formats[(week * weekly + slot) % formats.length],
        stage: "Idea",
      });
    }
  }
  return result;
}
export type Agency = { name: string; monthlyFee: number; videos: number; revisions: number; relevantWork: number; reporting: number; ownership: number; communication: number };
export const CRITERIA = [
  { key: "relevantWork", label: "Relevant work", weight: 30 },
  { key: "reporting", label: "Reporting and measurement", weight: 20 },
  { key: "ownership", label: "Ownership and exit terms", weight: 25 },
  { key: "communication", label: "Communication and delivery", weight: 25 },
] as const;
export function compareAgencies(agencies: Agency[]) {
  return agencies.map((a) => {
    const score = CRITERIA.reduce((sum, c) => sum + Math.min(5, Math.max(0, a[c.key])) / 5 * c.weight, 0);
    return {
      name: a.name.trim().slice(0, 100) || "Unnamed proposal",
      score: Math.round(score * 10) / 10,
      monthlyFee: Math.max(0, a.monthlyFee),
      videos: Math.max(0, a.videos),
      costPerVideo: a.videos > 0 ? Math.round(a.monthlyFee / a.videos * 100) / 100 : null,
      revisions: a.revisions,
    };
  }).sort((a, b) => b.score - a.score);
}
export function csvEscape(value: unknown): string {
  const original = String(value ?? "");
  // Spreadsheet programs can execute formulas in user-controlled CSV cells.
  // Preserve numeric values; neutralize formula-like text on export.
  const s = typeof value === "string" && /^[\s]*[=+@\-]/.test(original) ? "'" + original : original;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
export function exportCsv(rows: (string | number | null)[][]): string {
  return rows.map((row) => row.map(csvEscape).join(",")).join("\r\n");
}
