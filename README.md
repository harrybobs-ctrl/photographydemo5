# Multi-tenant photography demo site

A static photography and videography website (HTML5, CSS3 and vanilla JavaScript only) built to the layout of pradeepphotography.in. One copy of the site serves a demo for every customer: each customer gets a unique link, and the site fills in their business details from one configuration file.

No build step, server, database or framework is needed. It runs directly on GitHub Pages.

## Demo links

Once published at `https://harrybobs-ctrl.github.io/photographydemo5/`:

| Customer | Demo link |
|---|---|
| Pradeep Photography (default) | `https://harrybobs-ctrl.github.io/photographydemo5/` |
| Lotus Frames Studio (example) | `https://harrybobs-ctrl.github.io/photographydemo5/?client=lotus-frames` |
| Blank template | `https://harrybobs-ctrl.github.io/photographydemo5/?client=sample` |

The chosen customer stays active while the visitor browses, and every internal link carries `?client=<id>`, so any page can be shared directly, for example `.../services/wedding-photography/?client=lotus-frames`.

An unknown id shows the default studio with a small "Demo link not recognised" bar.

## Add a customer

1. Open `assets/js/site-config.js`.
2. Copy the `sample` block, paste it inside `clients`, and give it a new id (lowercase letters, numbers and hyphens, such as `sri-murugan-studio`).
3. Fill in the fields:

| Field | Example |
|---|---|
| `businessName`, `shortName`, `tagline` | "Sri Murugan Studio", "Sri Murugan", "Wedding Stories & Portraits" |
| `photographerName` | "Murugan K" |
| `phone`, `whatsapp` | digits with country code, no spaces or "+": `919876543210` |
| `email`, `address`, `city`, `state`, `pincode` | `state` is "Tamil Nadu" by default |
| `areasServed` | `["Vellore", "Katpadi", "Ranipet"]` |
| `googleMapsUrl`, `facebook`, `instagram`, `instagramHandle`, `youtube`, `pinterest` | leave `""` to hide that link and icon |
| `logo`, `aboutImage`, `heroPoster` | a Cloudinary public id (such as `DSC06314`) or a full image URL; `logo: ""` shows a camera icon |
| `heroVideo` | URL of an MP4 |
| `stats` | four `["value", "label"]` pairs |
| `testimonials` | optional; without it, clearly marked sample reviews are shown |
| `announcement` | text of the gold bar at the top |

4. Save, commit and push. The new link works as soon as GitHub Pages redeploys (usually within a minute).

To make one customer the main business of a copy of the site (for example when they buy it), set `defaultClient` to their id. Search engines then read their details from the page source.

## Publish on GitHub Pages

1. Create a repository and upload everything in this folder (keep `.nojekyll`).
2. Settings → Pages → Build and deployment → Deploy from a branch → `main` / root.
3. Replace the placeholder site address in the SEO tags, sitemap and robots file:

   ```bash
   grep -rl "https://harrybobs-ctrl.github.io/photographydemo5" . | xargs sed -i 's#https://harrybobs-ctrl.github.io/photographydemo5#https://your-name.github.io/your-repo#g'
   ```

   On macOS use `sed -i ''`. For a custom domain, use `https://www.yourdomain.in` instead.

All links are relative, so the site works at `https://harrybobs-ctrl.github.io/photographydemo5/` and on a custom domain. `404.html` detects the repository folder itself.

To preview locally, serve the folder (opening files directly from disk will not resolve folder links):

```bash
python3 -m http.server 8000
# then open http://localhost:8000/?client=lotus-frames
```

## Files

```text
index.html                 Home: hero film, about, featured collections, gallery, testimonials, festival collage
about/  services/  portfolio/  process/  testimonials/  faq/  contact/
privacy-policy/  terms-and-conditions/  404.html
services/<service>/        8 service pages (wedding, maternity, modeling, kids & baby, outdoor, special collections, pets, festival & events)
assets/css/styles.css      Shared styles (dark theme + light theme)
assets/css/responsive.css  Breakpoints for 320px to 1920px
assets/js/site-config.js   Central customer configuration
assets/js/main.js          Picks the customer and fills in the page
assets/js/navigation.js    Sticky header, full-screen menu, theme, film sound, back to top
assets/js/gallery.js       Filters, masonry/editorial view, lightbox, testimonial slider
data/services.json         Service names, descriptions, inclusions and related services
data/image-manifest.json   Which image is used for each service and page
sitemap.xml  robots.txt  .nojekyll
```

## How pages read the configuration

Elements that show business details carry a template, for example `<span data-t="{businessName}">` or `<a data-t-href="{telHref}">`. `main.js` replaces the tokens with the active customer's values. Available tokens are every field in the customer block plus: `phoneDisplay`, `whatsappDisplay`, `telHref`, `mailHref`, `waHref`, `fullAddress`, `areas`, `year`, `logoUrl`, `aboutImageUrl`, `heroPosterUrl`.

The HTML is pre-filled with the default customer so the site reads correctly with JavaScript off and for search engines.

## Images

All photographs come from the owner's Cloudinary library (`res.cloudinary.com/yrvv7xce`), the same images used on pradeepphotography.in, mapped to services in `data/image-manifest.json`. Cloudinary serves each at the right size (480 to 2000px wide) in WebP/AVIF where supported. The hero film is loaded from pradeepphotography.in.

## SEO included

Unique titles and meta descriptions, canonical URLs, Open Graph and Twitter Card tags, LocalBusiness + ProfessionalService schema (updated for the active customer), BreadcrumbList schema on inner pages, FAQPage schema on the FAQ page only, visible breadcrumbs, descriptive alt text, related-service links, sitemap, robots file and a custom 404 page.
