# PT. Prima Konstruksi

Phase 02 homepage structure for the PT. Prima Konstruksi company profile.

## Development

- Install dependencies with npm install.
- Start the local server with npm run dev.
- Run ESLint with npm run lint.
- Run TypeScript checks with npm run typecheck.
- Build production output with npm run build.

## Production metadata

Set `NEXT_PUBLIC_SITE_URL` to the verified HTTPS production origin before deploying. Configure it only for the production environment; Vercel preview builds ignore it automatically. Without a production URL, the site omits canonical and social-image URLs, disallows crawling, and returns an empty sitemap so no localhost or preview address is published.

## Homepage content

Each homepage section has its own component under src/components/sections. Shared layout and UI components remain under src/components/layout and src/components/ui.

Verified company content lives in src/content. Site, brand, and navigation configuration lives in src/config. Homepage sections use their corresponding content sources, and navigation links point to the homepage sections.

The homepage renders its src/content sources in every environment. The unused fixtures in src/content/preview.ts are not imported by the public homepage. Some company profile sections remain incomplete; illustrative photos are captioned and should not be treated as company project documentation. No contact form submission behavior or API is configured.

The original company logo, approved photographs, and audit_assets inventory were not present at initialization. Add approved originals under public/brand/logo and public/images when supplied. Do not publish the preview fixtures as company facts.
