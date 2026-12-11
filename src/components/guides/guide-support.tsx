import Link from "next/link";

import type { Doc, Node } from "@/lib/guide-content";

// Non-promotional resources are only offered when a matching published guide exists.
// This is a related reading/checklist prompt, not a claim that a downloadable file exists.
const resources: Record<string, { title: string; description: string; href: string }> = {
  "youtube-for-business": {
    title: "Business channel setup checklist",
    description: "Use our step-by-step setup guide to check ownership, branding, permissions and first uploads.",
    href: "/guides/how-to-create-a-youtube-channel-for-business",
  },
  "how-to-hire-a-youtube-agency": {
    title: "Compare agency costs before signing",
    description: "Review scope, retainers and deliverables alongside your hiring scorecard.",
    href: "/guides/youtube-channel-management-agency-cost",
  },
  "youtube-ads-agency-cost": {
    title: "Know when an agency makes sense",
    description: "Compare your own readiness and scope before committing to a retainer.",
    href: "/guides/when-to-hire-a-youtube-agency",
  },
  "youtube-seo": {
    title: "Explore the broader business strategy",
    description: "Put search optimization into a practical content and measurement workflow.",
    href: "/guides/youtube-for-business",
  },
  "youtube-script-structure-for-business": {
    title: "Plan the first five videos",
    description: "Use the channel setup walkthrough to turn a script into a publishable plan.",
    href: "/guides/how-to-create-a-youtube-channel-for-business",
  },
};

function externalCitations(doc: Doc) {
  const links = new Map<string, string>();
  function walk(node: Node) {
    if (node.type === "text") {
      for (const mark of node.marks ?? []) {
        if (mark.type !== "link") continue;
        const href = mark.attrs?.href;
        if (typeof href !== "string") continue;
        try {
          const url = new URL(href);
          if (
            !["http:", "https:"].includes(url.protocol) ||
            url.hostname === "ytagencies.com" ||
            url.hostname === "www.ytagencies.com"
          ) continue;
          if (!links.has(url.href)) links.set(url.href, url.hostname.replace(/^www[.]/, ""));
        } catch {
          // Relative links are internal, not external citations.
        }
      }
    }
    for (const child of node.content ?? []) walk(child);
  }
  for (const node of doc.content ?? []) walk(node);
  return [...links.entries()].slice(0, 12);
}

export function GuideSupport({ slug, doc }: { slug: string; doc: Doc }) {
  const resource = resources[slug];
  const citations = externalCitations(doc);
  if (!resource && citations.length === 0) return null;
  return (
    <div className="mt-12 space-y-8">
      {resource && (
        <aside aria-label="Recommended resource" className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <p className="mb-2 text-[13px] font-semibold uppercase tracking-wide text-text-2">Practical next step</p>
          <h2 className="mb-2 text-[20px] font-semibold">{resource.title}</h2>
          <p className="mb-4 text-[16px] leading-relaxed text-text-2">{resource.description}</p>
          <Link href={resource.href} className="font-semibold text-accent underline underline-offset-2">
            Open the related guide
          </Link>
        </aside>
      )}
      {citations.length > 0 && (
        <section aria-labelledby="guide-references" className="border-t border-line pt-7">
          <h2 id="guide-references" className="mb-2 text-[20px] font-semibold">References and further reading</h2>
          <p className="mb-3 text-[14px] leading-relaxed text-text-2">
            External pages linked in this guide. Listing a source does not mean its claims have been independently verified.
          </p>
          <ul className="list-disc space-y-1 pl-5 text-[15px]">
            {citations.map(([href, domain]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="break-words text-accent underline underline-offset-2">
                  {domain}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <Link href="/editorial-policy" className="mt-4 inline-block text-[14px] text-accent underline underline-offset-2">
            How we research and update guides
          </Link>
        </section>
      )}
    </div>
  );
}
