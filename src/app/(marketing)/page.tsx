import Link from "next/link";
import { FeaturedGuide, guidesPath } from "@/components/guides/guides-index";
import { GuideCard } from "@/components/guides/guide-parts";
import { GuideSearch } from "@/components/guides/guide-search";
import { JsonLd } from "@/components/json-ld";
import { getGuideCategories, getLiveGuides } from "@/lib/data/guides";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { BRAND_NAME } from "@/lib/site";
import { TOOL_DEFINITIONS } from "@/lib/youtube-tools";

export const revalidate = 3600;
const DESCRIPTION = "Practical guides to growing, producing and managing YouTube channels for creators and businesses.";
export const metadata = buildMetadata({ title: `${BRAND_NAME}: Build a better YouTube channel`, description: DESCRIPTION, path: "/" });

export default async function HomePage() {
  const [guides, categories] = await Promise.all([getLiveGuides(), getGuideCategories()]);
  const featured = guides.find(g => g.isFeatured) ?? guides[0];
  const category = (id: string | null) => categories.find(c => c.id === id) ?? null;
  const topics = categories.filter(c => guides.some(g => g.categoryId === c.id));
  const latest = guides.filter(g => g.slug !== featured?.slug).slice(0, 9);
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />
      <div className="mx-auto flex max-w-content flex-col gap-12 px-4 py-12 md:px-6 md:py-16">
        <header className="rounded-[28px] border border-line bg-raised p-6 md:p-12">
          <p className="mb-4 text-small uppercase tracking-wider">Independent YouTube education</p>
          <h1 className="max-w-reading text-display">Build a better YouTube channel.</h1>
          <p className="mt-4 max-w-reading text-[19px] text-text-2">{DESCRIPTION}</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/guides" className="rounded-full bg-accent px-5 py-3 font-semibold text-on-accent">Explore all guides</Link>
            <Link href="/editorial-policy" className="rounded-full border border-line px-5 py-3 font-semibold">Our editorial standards</Link>
          </div>
          <div className="mt-6 max-w-md"><GuideSearch initial="" /></div>
        </header>
        {topics.length > 0 && <section aria-labelledby="topics">
          <h2 id="topics" className="mb-6 text-h2">Explore by topic</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map(c => <Link key={c.id} href={guidesPath(c.slug)} className="rounded-2xl border border-line p-5 hover:border-text-2">
              <h3 className="text-lg font-semibold">{c.name}</h3>
              {c.description && <p className="mt-2 text-text-2">{c.description}</p>}
              <p className="mt-3 text-small">{guides.filter(g => g.categoryId === c.id).length} guides</p>
            </Link>)}
          </div>
        </section>}
        <section aria-labelledby="home-tools">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 id="home-tools" className="text-h2">Free interactive YouTube tools</h2>
            <Link href="/tools" className="font-semibold text-accent hover:underline">Browse all tools</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_DEFINITIONS.slice(0, 3).map((tool) => (
              <Link key={tool.slug} href={`/tool/${tool.slug}`} className="rounded-2xl border border-line bg-raised p-5 hover:border-accent">
                <h3 className="text-[19px] font-semibold">{tool.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-text-2">{tool.description}</p>
                <span className="mt-4 inline-block font-medium text-accent">Use calculator</span>
              </Link>
            ))}
          </div>
        </section>
        {featured && <section aria-labelledby="featured"><h2 id="featured" className="mb-6 text-h2">Start here</h2><FeaturedGuide guide={featured} category={category(featured.categoryId)} as="h3" /></section>}
        {latest.length > 0 && <section aria-labelledby="latest"><h2 id="latest" className="mb-6 text-h2">Latest guides</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-8">
            {latest.map(g => <GuideCard key={g.slug} guide={g} excerpt category={category(g.categoryId)} />)}
          </div>
          <Link href="/guides" className="mt-8 inline-block font-semibold text-accent hover:underline">Browse all guides</Link>
        </section>}
      </div>
    </>
  );
}
