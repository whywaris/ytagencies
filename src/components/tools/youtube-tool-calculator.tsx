"use client";

import { useMemo, useState } from "react";

import { calculateTool, type ToolDefinition } from "@/lib/youtube-tools";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const format = (n: number, unit: "usd" | "score" | "number" = "usd") =>
  unit === "usd" ? usd.format(n) : unit === "score" ? `${num.format(n)} / 20` : num.format(n);

export function YouTubeToolCalculator({ tool }: { tool: ToolDefinition }) {
  const defaults = () => Object.fromEntries(tool.fields.map((f) => [f.id, f.defaultValue]));
  const [values, setValues] = useState<Record<string, number>>(defaults);
  const result = useMemo(() => calculateTool(tool.slug, values), [tool.slug, values]);
  const update = (id: string, value: string) => {
    const field = tool.fields.find((f) => f.id === id);
    if (!field) return;
    // Keep inputs within the validated limits. Decimal inputs remain possible for money and RPM.
    if (value === "") return setValues((old) => ({ ...old, [id]: field.min }));
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return;
    setValues((old) => ({ ...old, [id]: Math.min(field.max, Math.max(field.min, parsed)) }));
  };
  return (
    <section id="calculator" aria-labelledby="calculator-heading" className="scroll-mt-20 overflow-hidden rounded-2xl border border-line bg-raised">
      <div className="border-b border-line bg-surface px-5 py-5 md:px-7">
        <h2 id="calculator-heading" className="text-[23px] font-semibold">Try the interactive calculator</h2>
        <p className="mt-1 text-[15px] leading-relaxed text-text-2">Change the inputs to reflect your own scenario. Results update immediately in your browser. No account or email is needed.</p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        <div className="grid gap-5 p-5 md:grid-cols-2 md:p-7">
          {tool.fields.map((field) => (
            <label key={field.id} className="flex min-w-0 flex-col gap-2">
              <span className="text-[15px] font-semibold">{field.label}</span>
              <span className="flex h-12 items-center rounded-lg border border-line bg-bg focus-within:border-accent focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
                {field.unit === "$" && <span aria-hidden className="pl-3 text-text-2">$</span>}
                <input
                  aria-label={field.label}
                  type="number"
                  inputMode={field.step && field.step < 1 ? "decimal" : "numeric"}
                  min={field.min}
                  max={field.max}
                  step={field.step ?? 1}
                  value={values[field.id]}
                  onChange={(event) => update(field.id, event.target.value)}
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[17px] tabular-nums outline-none"
                />
                {field.unit === "%" && <span aria-hidden className="pr-3 text-text-2">%</span>}
              </span>
              <span className="text-[13px] leading-relaxed text-text-2">{field.hint}</span>
            </label>
          ))}
          <div className="md:col-span-2">
            <button type="button" onClick={() => setValues(defaults())} className="min-h-11 rounded-full border border-line px-5 font-medium hover:border-accent hover:text-accent">
              Reset example inputs
            </button>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-5 border-t border-line bg-surface p-5 lg:border-t-0 lg:border-l md:p-7">
          <div>
            <p className="text-[14px] font-semibold text-text-2">{result.headline}</p>
            <p className="mt-2 break-words text-[clamp(2rem,4vw,3rem)] leading-tight font-semibold tracking-tight tabular-nums text-text">
              {format(result.value, result.unit)}
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {result.rows.map((row) => (
              <div key={row.label} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <dt className="max-w-[65%] text-[14px] leading-snug text-text-2">{row.label}</dt>
                <dd className="font-semibold tabular-nums">{format(row.value, row.unit ?? "usd")}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[14px] leading-relaxed">{result.explanation}</p>
          <p className="rounded-lg border border-line bg-raised p-3 text-[13px] leading-relaxed text-text-2">{result.warning}</p>
        </div>
      </div>
    </section>
  );
}
