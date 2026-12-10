# Editorial upgrades — batch 1 (10 December 2026)

This document tracks the first five editorial enhancements prepared against the existing **Supabase** CMS content. The published guides remain unchanged until reviewed and published in the admin UI.

## How the content works
- Live content is stored in `public.guides.body_json` (Tiptap) and `body_html`. `body_md` is empty for these guides.
- Drafts for published guides are held in `draft_json`, `draft_html`, `draft_meta` and `draft_updated_at`.
- The admin guide editor and preview already load draft content; the admin **Update** button publishes it after checks.
- Database content is **not** automatically synced from GitHub. Do not copy article HTML into JSX pages or merge drafts into published fields via an unreviewed migration.

## Five unpublished improvements (Supabase)
| Guide slug | Added practical material |
| --- | --- |
| `youtube-for-business` | Actionable 90-day launch plan with measurement approach |
| `youtube-ads-agency-cost` | Transparent illustrative flat-versus-percentage fee comparison |
| `youtube-channel-management-agency-cost` | Worked, illustrative package and deliverables comparison |
| `how-to-hire-a-youtube-agency` | Weighted shortlisting / hiring scorecard and access checks |
| `youtube-seo` | Observational optimization experiment with stated limitations |

Each draft adds one H2 section, three explanatory paragraphs, a suggested SEO title, a meta description and four key takeaways. Original published body and publication dates are preserved.

## Editorial QA before publishing
1. Preview via `/admin/guides/<guide-id>/preview` and check headings, spacing and metadata.
2. Check factual claims against recent primary sources (YouTube Help, Google Ads Help, official company pricing pages); independently verify links.
3. Keep all invented arithmetic examples marked **illustrative**. Do not claim first-hand testing or a pricing study unless source records exist.
4. Verify all relevant contextual internal links resolve; notably review `/guides/what-is-a-youtube-agency` against the published `/guides/youtube-agency`.
5. Add genuine images where they actually help, with accessible alt text; avoid fabricated interface screenshots.
6. Check consistency between Tiptap `draft_json` and `draft_html`, and that SEO titles/description respect CMS validation.
7. Use the CMS **Update** action, then confirm public rendering, structured metadata, page cache invalidation and the retained published date.

## Further work
- Review the five existing guides end-to-end and tighten any weak or unsourced numerical claims.
- Add properly linked original research and downloadable checklists.
- Audit and upgrade the other fifteen guides in focused batches.
- Add stronger, evidence-aware editorial checks to the CMS without blocking reasonable existing material.

*Status: five draft improvements saved and verified in Supabase; no changes published. This GitHub file is documentation only.*
