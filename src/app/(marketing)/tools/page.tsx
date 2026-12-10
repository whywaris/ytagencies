import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { BRAND_NAME } from "@/lib/site";
import { TOOL_DEFINITIONS } from "@/lib/youtube-tools";

const DESCRIPTION = "Free, interactive YouTube calculators for agency fees, video production, advertising budgets, earnings, sponsorship pricing and hiring readiness.";

export const metadata = buildMetadata({
  title: `Free YouTube Tools & Calculators | ${BRAND_NAME}`,
  description: DESCRIPTION,
  path: "/tools",
});

export default function ToolsPage() {
  const categories = ["Costs", "Revenue", "Planning"] as const;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }])} />
      <JsonLd data={collectionPageJsonLd({
        path: "/tools",
        name: "Free YouTube calculators and planning tools",
        description: DESCRIPTION,
        items: TOOL_DEFINITIONS.map((t) => ({ path: `/tool/${t.slug}`, name: t.title })),
      })} />
      <div className="mx-auto max-w-content px-4 py-12 md:px-6 md:py-16">
        <header className="max-w-reading">
          <p className="text-[13px] font-semibold uppercase tracking-widest text-text-2">Free tools</p>
          <h1 className="mt-3 text-display">YouTube tools that help you plan with real inputs.</h1>
          <p className="mt-5 text-[19px] leading-relaxed text-text-2">{DESCRIPTION} All tools run in the browser; no signup is required.</p>
          <p className="mt-3 text-[15px] text-text-2">The sample values are illustrative. Always use your own quotes, analytics or documented assumptions.</p>
        </header>
        {categories.map((category) => (
          <section key={category} aria-labelledby={`category-${category.toLowerCase()}`} className="mt-12">
            <h2 id={`category-${category.toLowerCase()}`} className="mb-5 text-h2">{category} tools</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {TOOL_DEFINITIONS.filter((tool) => tool.category === category).map((tool) => (
                <article key={tool.slug} className="flex flex-col rounded-2xl border border-line bg-raised p-6 transition-colors hover:border-accent">
                  <h3 className="text-[21px] font-semibold leading-tight">
                    <Link href={`/tool/${tool.slug}`} className="hover:text-accent">{tool.title}</Link>
                  </h3>
                  <p className="mt-3 flex-1 text-[16px] leading-relaxed text-text-2">{tool.description}</p>
                  <Link href={`/tool/${tool.slug}`} className="mt-5 self-start font-semibold text-accent underline underline-offset-2">
                    Open free tool
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ))}
        <aside className="mt-14 rounded-2xl bg-surface p-6 text-[15px] leading-relaxed text-text-2">
          <h2 className="mb-2 text-[19px] font-semibold text-text">How these tools are built</h2>
          <p>Each calculator shows its exact assumptions and a breakdown you can inspect. These are educational planning tools, not platform-connected forecasts or guaranteed earnings. For research principles and corrections, see the <Link href="/editorial-policy" className="text-accent underline">editorial policy</Link>.</p>
        </aside>
      </div>
    </>
  );
}
