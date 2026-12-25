# Prima Konstruksi Visual Asset Inventory and Mapping

Inspection date: 2026-12-25

All raster files under `public/images/` were inspected visually and their native dimensions were read from image metadata. The five assets listed as Unsplash in `asset-manifest.md` are stock photography, not company documentation. The newer files `about_img.jpg`, `hero_img.jpg`, `hse.jpg`, and `news_img.jpg` have no source metadata or provenance record; treat them as conceptual illustrations and do not present them as Prima Konstruksi evidence.

## Existing image inventory

| File | Dimensions / ratio | Visible subject and composition | Origin status and fit |
| --- | --- | --- | --- |
| `about/about_img.jpg` | 2400 × 1792 / 1.339 | Engineering team reviewing drawings at a table in a glass office; wide group and plans fill the frame. | Provenance unverified; treat as conceptual. Strong About fit; native ratio is near 4:3 and needs a crop for a 16:9 slot. |
| `about/construction-worker.jpg` | 1600 × 1067 / 1.499 | Worker on a timber building frame against a clear sky; subject sits left of center. | Unsplash stock per `asset-manifest.md`. Suitable for conceptual construction/structural service imagery; not a Prima project record. |
| `about/industrial-warehouse.jpg` | 2200 × 2980 / 0.738 | Tall view inside a large steel warehouse; strong columns, roof trusses, and open floor. | Unsplash stock per `asset-manifest.md`. Good facility subject, but portrait; a landscape 4:3 display requires a substantial CSS crop. |
| `hero/construction-site.jpg` | 2200 × 1300 / 1.692 | Concrete construction frame viewed through dark steel structure; the right half is brighter and deeper. | Unsplash stock per `asset-manifest.md`. Strong conceptual project image; wide enough for a 16:9 crop. |
| `hero/hero_img.jpg` | 1920 × 1088 / 1.765 | Large steel-frame construction scene at sunset; structure dominates center/right and the left has brighter negative space. | Provenance unverified; treat as conceptual. Best current hero composition and close to 16:9. |
| `hse/hse.jpg` | 1000 × 675 / 1.481 | Worker in PPE handling rebar, with construction activity behind. | Provenance unverified; treat as conceptual. Relevant to civil construction service imagery; medium resolution. |
| `hse/site-safety-team.jpg` | 1600 × 1067 / 1.499 | Several high-visibility workers at a worksite, with one close foreground figure on the right. | Unsplash stock per `asset-manifest.md`. Suitable conceptual HSE image; not company safety documentation. |
| `news/news_img.jpg` | 1200 × 630 / 1.905 | Hands holding a drawing in front of a steel-frame construction site; very wide composition. | Provenance unverified; treat as conceptual. Suitable for one News & Insights visual; moderate resolution. |
| `reference/haneiindonesia-co-id.png` | 1863 × 9417 / 0.198 | Full-page Hanei Indonesia website screenshot. | Design reference only. Excluded from website photography and all content mappings. |
| `services/industrial-interior.jpg` | 1600 × 1064 / 1.504 | Industrial interior with roof beams and structural steel; broad architectural framing. | Unsplash stock per `asset-manifest.md`. Suitable for a facility/workshop visual; not a company facility record. |

The `projects/`, `clients/`, and `certifications/` folders contain only `.gitkeep` files. No client logos or verified certification assets are present.

## Homepage section mapping

| Homepage section | Existing image(s) | Action | Notes |
| --- | --- | --- | --- |
| Hero | `hero/hero_img.jpg` | Reuse | Conceptual image, not a company project. Good wide composition with headline space on the left; use a responsive crop and gradient overlay. |
| About Us | `about/about_img.jpg` | Reuse | Conceptual team-planning scene. Use a 16:9 crop without modifying the original file. |
| Facilities | `about/industrial-warehouse.jpg`, `services/industrial-interior.jpg` | Reuse + Generate 1 | Reuse for warehouse and workshop tiles. The warehouse image is portrait and needs a deliberate crop. Generate one distinct large-scale facility scene. |
| Services | `about/construction-worker.jpg`, `hse/hse.jpg` | Reuse + Generate 2 | Reuse for structural construction and civil work. Generate steel fabrication and technical planning/coordination visuals. |
| Why Choose Us | None | Generate 1 | Needs a dedicated precision/structural-detail image; existing photos do not make that detail their subject. |
| Projects | `hero/construction-site.jpg` | Reuse + Generate 2 | Reuse as one conceptual industrial construction visual. Generate two distinct conceptual construction environments. Do not assign names, locations, clients, dates, or claims. |
| HSE Commitment | `hse/site-safety-team.jpg` | Reuse | Conceptual stock safety image; label it as illustrative, never as company safety documentation. |
| News & Insights | `news/news_img.jpg` | Reuse + Generate 2 | Reuse for engineering/architecture. Generate industrial technology/infrastructure and safety/innovation editorial visuals. |
| Contact | None | Generate 1 | Needs a conceptual corporate office or engineering-facility exterior. |
| Clients | None | Do not generate | Requires authentic client logos supplied separately. |
| Certifications | None | Do not generate | Requires verified certificate and issuer assets supplied separately. |

Generation plan: 9 independent conceptual images. Proposed location: `public/images/generated/` with the requested section folders (`01-Hero`, `02-About`, `03-Facilities`, `04-Services`, `05-Why-Choose-Us`, `06-Projects`, `07-HSE`, `08-News`, `09-Contact`). Existing assets remain in their current paths and will not be overwritten, modified, or renamed.

## Generation status

No images have been generated. This session does not expose the built-in image generation tool. The image generation skill permits its CLI fallback only after the user explicitly requests or confirms CLI/API mode. A connected image-generation provider is needed to produce the nine planned files.
