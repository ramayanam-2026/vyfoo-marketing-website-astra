# Vyfoo Marketing Website

Public marketing site for **Vyfoo**, a hybrid cloud-and-offline restaurant operating
system by VYQDA Technologies. This repository is the marketing site only. It does not
contain the product application, staff dashboard, or backend.

## Stack

- **Astro 5** (static output), TypeScript (strict), no UI framework.
  Astro 5 is used because Astro 7 requires Node ≥ 22.23.4; upgrade once that is available.
- Hand-written CSS design system (`src/styles/`), no Tailwind.
- `@astrojs/sitemap`, Astro Content Collections (blog).
- Client JavaScript is limited to small bundled scripts (tabs, mobile menu / dropdowns,
  lead forms, calculator, kitchen-timer ticker, GA4 event tracking). No JS framework ships to the browser.
- Fonts: Plus Jakarta Sans (display), Inter (body), JetBrains Mono (technical labels),
  loaded from Google Fonts in `BaseLayout.astro`.

## Commands

```bash
npm install
npm run dev         # local dev server
npm run build       # runs check:css first, then the production build to dist/
npm run preview     # preview the production build
npm run check       # Astro + TypeScript diagnostics
npm run check:css   # fails if any var(--x) points at an undefined custom property
npm run check:env   # prints a notice (never fails) when the webhook / signup URL are unset
```

## Design system

Everything visual flows from two files:

- `src/styles/tokens.css`: colours, type, a **complete** spacing scale, radii, shadows,
  and the single button size.
- `src/styles/global.css`: base typography, sections, buttons, cards, forms chrome, the
  dark product-window primitives, and shared patterns.

Rules the system enforces:

- **Rhythm:** white → slate-50 → obsidian (`#090D16`). Dark sections are used for hybrid
  architecture, governance, closing CTA bars, and the footer.
- **Brand crimson `#E11D48`** is reserved for primary CTAs, active indicators, and key
  highlights. No large pastel/pink surfaces.
- **One button size** everywhere: 52px tall, 28px horizontal padding, 12px radius. Variants
  (`btn--primary`, `btn--ghost`, `btn--on-ink`, `btn--outline-on-ink`) change colour only. Below
  640px every `.btn` is full-width. `.btn--lg` is intentionally a no-op. **One deliberate
  exception:** the two desktop header CTAs are compact (40px tall, 1.1rem padding, 0.875rem
  font) to keep the 68px sticky header slim; the mobile menu CTAs use the standard size.
- **Sans-serif only.** No serif faces anywhere.
- **Spacing tokens must exist.** An undefined `var(--space-N)` silently invalidates the
  whole CSS declaration (padding collapses to 0). `npm run check:css` runs automatically
  before every build and fails on any undefined variable without a fallback.

Reusable pieces: `ui/Icon` (single SVG icon set), `ui/BrandLogo`, `navigation/SiteHeader`,
`layout/SiteFooter`, `marketing/ProductPreviewTabs`, `WorkflowPipeline`,
`ArchitectureDiagram`, `HQDashboardPreview`, `FaqAccordion`, `LeakageCalculator`,
`conversion/EnterpriseLeadForm`, `conversion/ContactForm`.

## Brand assets

The header and footer use the official logo hosted on Vercel Blob: `LOGO_URL` in
`src/lib/urls.ts` (override with `PUBLIC_VYFOO_LOGO_URL`). It is shown 36px tall (capped at
176px wide so a wide lockup cannot crowd the nav), sits on a white plate in the dark footer so
it stays legible, and is the `logo` in the Organization structured data. If the image ever
fails to load, the original gradient "V" lockup takes over automatically.

**Still placeholders:** the favicon (`public/favicon.svg`, `favicon.ico`), the apple-touch icon,
and the social share image (`public/images/og-default.png`) show the placeholder "V" mark. They
need the logo file itself (not just a hosted URL) to be regenerated; hosting the file in
`public/` would also remove the dependency on the external URL.

## Configuration

Copy `.env.example` to `.env`. Nothing is required to build.

| Variable | Used for | Fallback until set |
|---|---|---|
| `PUBLIC_VYFOO_SIGNUP_URL` | "Start Free Trial" CTAs | `/pricing#start-trial` |
| `PUBLIC_VYFOO_LOGIN_URL` | Customer login | `/contact` |
| `PUBLIC_VYFOO_SANDBOX_URL` | Product sandbox | `/pricing#start-trial` |
| `PUBLIC_VYFOO_APP_URL` | Base app URL (reserved) | none |
| `PUBLIC_VYFOO_LEADS_ENDPOINT` | Webhook that receives all three lead forms | forms say they are not connected (mailto fallback) |
| `PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 ID override | `G-14XFNTXMSY` (see `src/lib/analytics.ts`) |
| `PUBLIC_VYFOO_LOGO_URL` | Optional logo image override | Vercel Blob logo (see `src/lib/urls.ts`) |

All CTA destinations are centralised in `src/lib/urls.ts`. `PUBLIC_` values are inlined
into the browser bundle, so never put secrets in them.

### Lead forms and the webhook

Three forms share one engine (`src/lib/forms.ts`): **Book Enterprise Demo** (`/contact/demo`),
**Talk to Enterprise Sales** (`/contact/enterprise`) and **General Contact** (`/contact`).
Each POSTs JSON to the webhook in `PUBLIC_VYFOO_LEADS_ENDPOINT`. The value is read at build time in
`src/lib/urls.ts` (`leadsEndpoint`), passed by each form component to the browser through a
`data-endpoint` attribute on the `<form>`, and used by `src/lib/forms.ts`.

> **The webhook URL is deliberately not in this repository.** The repo is public, and a
> webhook URL works like a write key to your automation. Put it in a local `.env` and in your
> hosting provider's environment variables (it is read at build time, so **redeploy after
> setting it**). `npm run build` prints a notice when it is missing.

Payload (JSON, `Content-Type: application/json`):

```jsonc
{
  "formType": "contact" | "demo" | "enterprise",   // use this to route in your workflow
  "formName": "General Contact" | "Book Enterprise Demo" | "Talk to Enterprise Sales",
  "fullName": "...", "workEmail": "...", "company": "...",
  // contact:    "phone", "message"
  // demo/sales: "role", "country", "outletCount", "operatingModel", "currentSystem",
  //             "primaryChallenge", "implementationTimeline"
  "pageUrl": "https://vyfoo.com/contact/demo", "referrer": "...",
  "utm": { "utm_source": "...", "utm_medium": "..." },   // only when present in the URL
  "submittedAt": "2026-01-01T00:00:00.000Z", "site": "vyfoo.com"
}
```

The receiving webhook must **allow cross-origin POSTs from `https://vyfoo.com`** (n8n: Webhook
node → Options → Allowed Origins) and answer **2xx** on success. If CORS is missing, the form
shows its error state instead of success.

Behaviour guarantees: validation is per field with accessible errors; success is shown only for
a 2xx response; on any failure the visitor's input is kept and a mailto fallback is offered; with
no endpoint configured it says so plainly and sends nothing; a hidden honeypot drops bot
submissions without contacting the webhook; no form values are sent to Google Analytics.
The webhook URL is visible to anyone who views the page source (unavoidable for browser
posts), so consider rate limiting or a bot check on the receiving workflow if spam appears.

### Analytics (Google Analytics 4)

GA4 (`G-14XFNTXMSY`) loads on every page in **production builds only** (never under
`astro dev`); the bootstrap is in `src/layouts/BaseLayout.astro`. Preview and staging
deployments are production builds, so they will report to the same property unless you set
`PUBLIC_GA_MEASUREMENT_ID` for them or filter by hostname in GA.

- **Consent Mode v2:** analytics storage is *denied by default* for the EEA, UK and Switzerland
  (no analytics cookies there, cookieless signals only) and granted elsewhere; advertising
  storage, ad personalization and Google signals are off everywhere. There is **no consent
  banner**, so EEA/UK visitors stay in the denied state. Add one (and call
  `gtag("consent", "update", ...)`) if you want full measurement there.
- **Events** (`src/lib/analytics.ts`, delegated click tracking in `BaseLayout.astro`):
  `enterprise_demo_cta_clicked`, `contact_sales_clicked`, `trial_cta_clicked`,
  `pricing_plan_selected` (with `plan`), `comparison_page_viewed` (with `competitor`),
  `calculator_used` (once per page view), `enterprise_form_started` / `enterprise_form_submitted`,
  `contact_form_started` / `contact_form_submitted`, and GA's `generate_lead` on any successful
  form. Event parameters never contain personal data.
- `/privacy` and `/cookies` describe this behaviour; they remain placeholders pending legal review.

## Deployment notes

- Output is static (`dist/`). Any static host works.
- **404:** confirm the host serves `dist/404.html` with HTTP status **404** for unknown
  paths rather than returning the homepage with a 200.
- **`/contact/sales`** is a meta-refresh redirect stub to `/contact/enterprise`
  (`noindex`, excluded from the sitemap). Configure a real **301** at the host if possible.
- `site` in `astro.config.mjs` is `https://vyfoo.com`; it drives canonicals, the sitemap,
  and structured data.

## Claims that still need product-side verification

The copy avoids invented certifications, integrations, customers, and metrics. These statements describe intended
product behaviour and should be confirmed against the real product:

- "Hybrid Local-Network Offline Mode", the **Local node** in the architecture diagram, and `LOCAL NODE READY` in the
  preview chrome.
- Workflow tags such as `AUTO-DEDUCT` (recipe-level stock deduction) and `STATION ROUTED`.
- Capabilities stated as fact: role-based permissions with manager PINs, the audit trail, cash reconciliation,
  hold-and-fire course pacing, seat and item bill splits, QR ordering in the browser, WhatsApp order notifications,
  per-terminal sync status, and encryption in transit (TLS 1.2/1.3) and at rest.
- **Pricing:** Starter is billed annually only, at $1,100 per outlet per year globally and ₹14,999 per outlet per year (excluding GST) in
  India, with no monthly price. The 30-day money-back guarantee and the absence of a setup fee are stated in the Terms.

Product previews use generic menu and outlet content, and the HQ preview is captioned "Live HQ Rollup • All Outlets".

## Not yet done

- Favicon, apple-touch icon, and the social share image still use a placeholder "V" mark; they need the real logo file.
- No cookie consent banner exists (the Cookie Policy describes the regional analytics defaults).
- Fonts and the logo are loaded from external hosts; self-hosting would remove those dependencies.
- Counsel review of the legal pages, and product confirmation of anything under "Deliberately not claimed" below.

## Content maintenance

- **Legal pages** (`/privacy`, `/terms`, `/cookies`) share `src/layouts/LegalLayout.astro`. Its "Last Updated" line defaults to
  November 2026; pass `updated` or change the default whenever the text changes. Have counsel review these documents before
  relying on them for contracts or regulatory purposes.
- **FAQs** live beside the content they describe (`src/data/products.ts`, `solutions.ts`, `comparisons.ts`, `pricing.ts`,
  `faqs.ts`, and inline on the problem and regional pages). Each array renders both the visible accordion and the FAQPage JSON-LD,
  so the two cannot drift apart.
- **Comparisons** (`src/data/comparisons.ts`) use the vendors' own public pages and independent listings, reviewed as of
  `COMPARISON_AS_OF`. No competitor prices are quoted because they vary by region and date. Update the date whenever the facts
  are re-verified.
- **Deliberately not claimed:** ZATCA e-invoicing and Arabic receipts (Saudi/UAE pages), native delivery-aggregator, PMS, and ERP
  integrations (described as scoped per deployment), and SOC 2 / PCI DSS (Security page). Add a claim only once the product
  supports it.
- **Cookie consent:** there is no on-site consent banner. The Cookie Policy describes the regional analytics defaults
  (denied by default for the EEA, UK, and Switzerland), so add a banner before changing that wording.
- **Partner program** (`/partners`): the commission range, personas, steps, and FAQs live in `src/data/partners.ts`
  (`PARTNER_RATE_MIN` and `PARTNER_RATE_MAX` drive every mention of the range, and the earnings tables are calculated from
  the published Starter prices). Every "Become a Partner" button goes to `/contact?topic=partners#message`, which preselects
  "Partners" in the contact form's inquiry-type dropdown and reveals the partner application fields. Partner submissions reach
  the leads webhook with `inquiryType: "partners"` and `formName: "Partner Application"`. Payout timing and referral
  attribution are intentionally not published; they are set in the partner agreement.
- **Live chat (Crisp):** the widget is loaded from `BaseLayout.astro` on every page in production builds. The website ID is the
  public constant `CRISP_WEBSITE_ID` in `src/lib/urls.ts` (override or switch off with `PUBLIC_CRISP_WEBSITE_ID`). The script is
  injected after the page has loaded and the browser is idle, or at the visitor's first interaction. The Privacy and Cookie
  policies describe the chat storage; if you enable Crisp's "Total Privacy Mode" (no cookie until a visitor opens the chat),
  update the Cookie Policy wording to match.
- **Canonical URLs and redirects:** every canonical, Open Graph, structured-data, and sitemap URL is built with `absoluteUrl()` in
  `src/lib/seo.ts`, which strips trailing slashes (the root stays `https://vyfoo.com/`). `vercel.json` sets
  `"trailingSlash": false`, so Vercel 308-redirects any `/x/` request to `/x`, and holds the permanent 301 redirects for legacy
  URLs that Search Console still shows. Add a rule there whenever a URL is retired, and point it at a page that exists.
- **Answer-first boxes:** `AnswerBox.astro` sits directly under the H1 on the guides, the hybrid offline feature page, the
  inventory variance page, and the staff theft page. The build fails if a box is not 40-50 words or does not name Vyfoo.
- **Solution page SEO:** `src/data/solutions.ts` accepts optional `seo` (title, description, H1) and `sections` (extra H2 blocks)
  per solution; the cafe, QSR, and multi-outlet pages use them. The five keyword anchors used on the hub, homepage, and footer
  live in `solutionAnchors` in `src/data/navigation.ts`.
- **Comparison titles:** `comparisonSeo()` in `src/data/comparisons.ts` builds each "[Competitor] Alternative (year) | Vyfoo vs."
  title. Update `COMPARISON_YEAR` together with `COMPARISON_AS_OF` when the facts are re-verified.
- **Meta description check:** `npm run build` ends with `scripts/check-meta.mjs`, which fails the build if any indexable page has a
  meta description under 70 or over 155 characters (redirect stubs, noindex pages, and the 404 page are skipped). Run it alone with
  `npm run check:meta`, or set `SEO_CHECK=warn` to print the list without failing. Feature pages take their description from
  `metaDescription` in `src/data/products.ts`, and solution pages from `seo.description` or `metaDescription` in
  `src/data/solutions.ts`; other pages set it on their layout; blog posts use the `description` front-matter field.
