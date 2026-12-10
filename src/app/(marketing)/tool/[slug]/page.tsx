import Link from "next/link";
import { notFound } from "next/navigation";

import { YouTubeToolCalculator } from "@/components/tools/youtube-tool-calculator";
import { PracticalTool } from "@/components/tools/practical-tool";
import { JsonLd } from "@/components/json-ld";
import { TOOL_ARTICLES } from "@/lib/tool-articles";
import { breadcrumbJsonLd, faqJsonLd, webPageJsonLd } from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { BRAND_NAME, absoluteUrl } from "@/lib/site";
import { TOOL_DEFINITIONS, getTool } from "@/lib/youtube-tools";

export const dynamicParams = false;
export function generateStaticParams() {
  return TOOL_DEFINITIONS.map((tool) => ({ slug: tool.slug }));
}
export async function generateMetadata({ params }: PageProps<"/tool/[slug]">) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return buildMetadata({ title: `${tool.shortName} Tool | ${BRAND_NAME}`, description: tool.description, path: `/tool/${slug}` });
}

export default async function ToolPage({ params }: PageProps<"/tool/[slug]">) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();
  const article = TOOL_ARTICLES[tool.slug];
  const path = `/tool/${tool.slug}`;
  const faqs = article.faqs;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Tools", path: "/tools" },
        { name: tool.title, path },
      ])} />
      <JsonLd data={webPageJsonLd({
        path,
        name: tool.title,
        description: tool.description,
      })} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: tool.title,
        description: tool.description,
        url: absoluteUrl(path),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements: "A modern browser with JavaScript enabled",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
        publisher: { "@type": "Organization", name: BRAND_NAME, url: absoluteUrl("/") },
        featureList: tool.fields.length ? tool.fields.map((field) => field.label) : [tool.description, "Interactive editing", "Local calculation and download"],
      }} />
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="mx-auto max-w-content px-4 pb-20 pt-8 md:px-6 md:pt-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-[14px] text-text-2">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span aria-hidden>›</span>
          <Link href="/tools" className="hover:text-accent">Tools</Link>
          <span aria-hidden>›</span>
          <span aria-current="page" className="text-text">{tool.shortName}</span>
        </nav>
        <header className="max-w-[850px]">
          <p className="text-[13px] font-semibold uppercase tracking-widest text-text-2">{tool.category} · Interactive free tool</p>
          <h1 className="mt-3 text-display text-balance">{tool.title}</h1>
          <p className="mt-5 max-w-reading text-[19px] leading-relaxed text-text-2">{tool.description}</p>
          <a href="#calculator" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-semibold text-on-accent">Use calculator</a>
        </header>
        <div className="mt-10">{tool.fields.length ? <YouTubeToolCalculator tool={tool} /> : <PracticalTool slug={tool.slug} />}</div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_230px]">
          <article className="max-w-[760px] min-w-0 text-[17px] leading-[1.75] text-text md:text-[18px] md:leading-[1.72]">
            <div className="mb-10 space-y-5">
              {article.intro.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>
            {article.sections.map((section, index) => (
              <section key={section.heading} id={`section-${index + 1}`} className="mb-11 scroll-mt-20">
                <h2 className="mb-5 text-[clamp(1.4rem,2.5vw,1.8rem)] font-semibold leading-snug">{section.heading}</h2>
                {section.paragraphs.map((paragraph, i) => <p key={i} className="mb-5">{paragraph}</p>)}
              </section>
            ))}
            <aside className="mt-10 rounded-2xl border border-line bg-surface p-6">
              <h2 className="mb-3 text-[20px] font-semibold">Related practical guides</h2>
              <p className="text-[15px] text-text-2">Continue with a deeper explanation of the topic, independent of the calculator.</p>
              <Link href={tool.relatedGuide.href} className="mt-3 inline-block font-semibold text-accent underline underline-offset-2">{tool.relatedGuide.label}</Link>
              {tool.supportingGuide && (
                <div className="mt-4">
                  <Link href={tool.supportingGuide.href} className="font-semibold text-accent underline underline-offset-2">{tool.supportingGuide.label}</Link>
                  <p className="mt-1 text-[14px] leading-relaxed text-text-2">{tool.supportingGuide.reason}</p>
                </div>
              )}
            </aside>
            <section id="faqs" aria-labelledby="faqs-heading" className="mt-14 scroll-mt-20">
              <h2 id="faqs-heading" className="mb-6 text-[28px] font-semibold">Frequently asked questions</h2>
              <div className="divide-y divide-line rounded-2xl border border-line bg-raised px-5">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-4">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <span aria-hidden className="text-accent group-open:rotate-45">+</span>
                    </summary>
                    <p className="pb-3 text-[16px] leading-relaxed text-text-2">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-20 space-y-3 rounded-xl border border-line p-4 text-[14px]">
              <p className="font-semibold">On this page</p>
              <a href="#calculator" className="block text-accent">Calculator</a>
              {article.sections.map((section, index) => (
                <a key={section.heading} href={`#section-${index + 1}`} className="block leading-snug text-text-2 hover:text-accent">
                  {section.heading}
                </a>
              ))}
              <a href="#faqs" className="block text-text-2 hover:text-accent">FAQs</a>
            </nav>
          </aside>
        </div>
        <section className="mt-16 border-t border-line pt-8">
          <h2 className="mb-5 text-h2">Explore more free tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_DEFINITIONS.filter((other) => other.slug !== tool.slug).slice(0, 3).map((other) => (
              <Link key={other.slug} href={`/tool/${other.slug}`} className="rounded-xl border border-line p-5 hover:border-accent">
                <h3 className="font-semibold">{other.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-text-2">{other.description}</p>
              </Link>
            ))}
          </div>
          <Link href="/tools" className="mt-6 inline-block font-semibold text-accent underline underline-offset-2">View all YouTube tools</Link>
        </section>
      </div>
    </>
  );
}
