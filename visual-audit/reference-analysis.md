# Reference and Visual Audit

Audit date: 2026-12-24

## Captures

- Primary reference: [Hanei Indonesia](https://www.haneiindonesia.co.id/)
- Secondary reference: [Abhipraya](https://abhipraya.co/)
- Local development preview: `http://localhost:3000/`

Before screenshots are in `visual-audit/before/references/` and `visual-audit/before/local/`. The `*-scrolled.png` captures scroll through each page first so lazy-loaded imagery and AOS sections are present. Full-page desktop views are available at 1280px and 1440px; mobile and tablet views are available at 375px, 430px, and 768px.

## Hanei Indonesia: primary visual reference

- **Header:** one compact white horizontal bar, about 62px tall at 1280px. The logo and navigation share the row. The mobile header collapses to a menu button.
- **Hero:** full-bleed image composition, about 625px tall at 1280px. The headline and two actions sit in the left portion of the frame. A red diagonal edge and a low contrast image treatment give the section its industrial character.
- **Typography:** compact uppercase headings with a clear two-line hero message; body copy is smaller and restrained. Section headings are far smaller than the hero heading.
- **Container:** approximately 35px side padding at 1280px, with large image regions reaching to the viewport edge where the composition calls for it.
- **About:** an asymmetric text and facility-photo split. The image takes the larger share, with a diagonal boundary and a caption label. A row of five facility photos follows.
- **Services:** a pale neutral section with a square icon grid, four columns across on desktop. The cells use thin dividers rather than rounded cards.
- **Strengths:** four open icon and text columns on white, with fine vertical separators.
- **Projects:** a compact row of small landscape thumbnails and short descriptions.
- **HSE:** a full-width red band containing safety topics and metric cells. The layout is useful; its company claims and statistics are not reused.
- **Clients and certifications:** client logos and a customer table sit side by side, followed by a simple certification row. No third-party names or logos are reused.
- **Contact and footer:** a light contact area with details, form, and map region transitions to a charcoal multi-column footer.
- **Spacing and image treatment:** section padding varies by content. Photos are generally rectangular, edge-to-edge within their grids, with captions over dark strips. Card corners and shadows are minimal.

## Abhipraya: secondary reference

- **Header:** a white header around 90px tall, with brand at left, links across the middle, and a colored contact action at right.
- **Hero:** a wide image-backed block with a large two-line headline, supporting copy, and one action.
- **Content rhythm:** image-led feature cards and text-and-image split sections alternate with broad white and light-gray areas. The page uses substantially more whitespace than Hanei.
- **Use in this refinement:** the full-width photo hero and occasional image-backed feature treatment are relevant. Its blue palette and technology-specific content are not carried over.

## Before: local visual issues recorded before code changes

1. The local hero used a two-column text layout and a dark geometric placeholder, unlike Hanei's full-width image composition.
2. The about and project visuals were generic panels, not photography. Service, strength, and HSE sections relied heavily on repeated card styling.
3. Empty content collections created large visually empty areas and sparse cards. Production only showed the hero and omitted the rest of the requested structure.
4. The development top bar plus navbar occupied about 96px before the hero, while Hanei's desktop header was about 62px.
5. The contact panel and footer had tall, vertically stacked mobile layouts; the footer also had an empty contact column when no verified contact details were available.
6. There were no original company photos, client logos, project records, or certification documents in `public/`.

## Refinement decisions

- Use a full-width hero placeholder, an asymmetric About layout, and a facility image mosaic with deliberate placeholder proportions.
- Keep service and strength layouts open, use an editorial project empty state, and give HSE a dark section with restrained orange and red accents.
- Do not render the stock illustrations from the earlier preview. Keep project, client, certification, and news content pending until approved material is supplied.
- Include all requested sections and navigation anchors in both development and production.
- Preserve the existing AOS provider and use the existing Next.js Image component when approved local company imagery is supplied.

## Earlier iteration screenshots

The files in `visual-audit/after/development/` and `visual-audit/after/production/` show an earlier iteration and do not reflect the current placeholder-only layout. No new browser screenshots were available during this refinement.
