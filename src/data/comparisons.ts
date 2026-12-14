import type { Faq } from "./faqs";

export const COMPARISON_AS_OF = "November 2026";
/** Year shown in comparison titles; update it together with COMPARISON_AS_OF when the facts are re-verified. */
export const COMPARISON_YEAR = 2026;

export interface ComparisonRow {
  label: string;
  vyfoo: string;
  competitor: string;
}

export interface Comparison {
  slug: string;
  /** Name used in "[altName] Alternative" titles and headings. */
  altName: string;
  /** Short name used in "Vyfoo vs. [shortName]". */
  shortName: string;
  /** Adds "Best " before the alternative title. */
  best?: boolean;
  titleSuffix?: string;
  relatedGuide?: { label: string; href: string };
  /** Display name used in headings and copy. */
  competitor: string;
  summary: string;
  /** Where the competitor genuinely leads. */
  excels: string[];
  /** Why operators choose Vyfoo against this specific competitor. */
  whyVyfoo: string[];
  rows: ComparisonRow[];
  bestFitVyfoo: string;
  bestFitCompetitor: string;
  faqs: Faq[];
  sources: { label: string; url: string }[];
}

// Shared Vyfoo statements, so every page describes Vyfoo identically.
const V = {
  markets: "Built for India, the GCC, and Southeast Asia, with configurable GST, VAT, and sales-tax workflows.",
  hardware: "Hardware-agnostic: iPads, Android terminals, Windows touchscreens, and browser-based screens including smart TVs.",
  pricing: "Flat $1,100/year per outlet (₹14,999/year in India, excluding GST) with POS, KDS, QR ordering, Order Status Display, inventory, CRM, and reporting included. No setup fee and a 30-day money-back guarantee.",
  kds: "Kitchen Display System with station routing, included in every plan.",
  inventory: "Recipe-level inventory with automatic deduction on every sale, included in every plan.",
  offline: "Hybrid architecture: order entry continues over the local network and syncs to the cloud when the connection returns.",
  multi: "HQ menu publishing and cross-store analytics with Growth (2–10 outlets) and Enterprise (10 to 200+ outlets).",
  integrations: "CSV and Excel export today; ERP, accounting, aggregator, and PMS connections are scoped per deployment.",
};

const WHY = {
  pricing:
    "All-in-one transparent pricing: $1,100 per outlet per year includes POS, KDS, QR ordering, Order Status Display, inventory, CRM, and reporting instead of selling them as add-on modules.",
  hardware:
    "Hardware-agnostic flexibility: Vyfoo runs on iPads, Android terminals, Windows touchscreens, and smart TVs, so you keep the devices you already own.",
  order:
    "A unified single-order architecture: one order flows from the POS or QR menu through the KDS and pickup display into inventory and HQ reporting.",
  offline:
    "Hybrid offline architecture: order entry keeps running over the local network during an outage and syncs to the cloud when the connection returns.",
  selfServe:
    "A self-serve start: a free trial with no credit card for single outlets, and guided onboarding when you grow into multiple locations.",
};

export const comparisons: Comparison[] = [
  {
    slug: "vyfoo-vs-toast",
    altName: "Toast POS",
    shortName: "Toast",
    best: true,
    titleSuffix: " Compared",
    relatedGuide: { label: "Toast vs. Lightspeed vs. Vyfoo: the three-way guide", href: "/blog/toast-vs-lightspeed-vs-vyfoo" },
    competitor: "Toast",
    summary:
      "Toast is a restaurant platform that bundles POS software, its own hardware, and integrated payment processing. It is built around the US market, with regional offerings published for Canada, the UK, Ireland, and Australia.",
    excels: [
      "A single-vendor stack: Toast's own terminals, handhelds, kiosks, and KDS paired with integrated payment processing",
      "Offline mode that keeps orders, tickets, and card payments running through an outage and syncs when connectivity returns",
      "A broad ecosystem of add-on products and partner integrations around the POS",
    ],
    whyVyfoo: [WHY.pricing, WHY.hardware, WHY.order],
    rows: [
      { label: "Market focus", competitor: "US-first, with regional offerings for Canada, the UK, Ireland, and Australia", vyfoo: V.markets },
      { label: "Hardware", competitor: "Toast's own hardware line: Flex terminal, Go handheld, kiosk, KDS, and guest display", vyfoo: V.hardware },
      { label: "Pricing structure", competitor: "Tiered software plans plus hardware and card-processing fees; KDS and handhelds sit in higher tiers or optional add-ons", vyfoo: V.pricing },
      { label: "Kitchen display", competitor: "Toast KDS, as a higher-tier feature or add-on", vyfoo: V.kds },
      { label: "Offline operation", competitor: "Offline mode for orders, tickets, and card payments, synced when the connection returns", vyfoo: V.offline },
      { label: "Integrations", competitor: "A large partner ecosystem across online ordering, payroll, loyalty, and financing", vyfoo: V.integrations },
    ],
    bestFitCompetitor: "US restaurants that want hardware, payments, and a deep add-on ecosystem from one vendor.",
    bestFitVyfoo:
      "Operators in India, the GCC, and Southeast Asia, and any group that wants to keep its own devices and pay one flat price that already includes KDS, QR ordering, inventory, and CRM.",
    faqs: [
      {
        question: "Does Vyfoo require proprietary hardware like Toast?",
        answer:
          "No. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based displays including smart TVs, with thermal printers for tickets and receipts.",
      },
      {
        question: "Which is the better fit for a restaurant outside the US?",
        answer:
          "Toast publishes offerings for a handful of countries beyond the US. Vyfoo is built for India, the GCC, and Southeast Asia, with configurable GST and VAT workflows.",
      },
      {
        question: "What does the Vyfoo Starter plan include compared with Toast's plans?",
        answer:
          "Vyfoo's Starter ($1,100 per outlet per year) includes POS, KDS, QR ordering, Order Status Display, inventory, CRM, and reporting for one outlet. Toast sells software tiers plus hardware and processing, with KDS and handhelds in higher tiers or add-ons.",
      },
    ],
    sources: [
      { label: "Toast restaurant POS", url: "https://pos.toasttab.com/" },
      { label: "Toast UK", url: "https://pos.toasttab.com/uk" },
      { label: "Toast Canada", url: "https://pos.toasttab.com/ca" },
      { label: "Toast Australia", url: "https://pos.toasttab.com/au" },
    ],
  },
  {
    slug: "vyfoo-vs-square",
    altName: "Square for Restaurants",
    shortName: "Square",
    competitor: "Square for Restaurants",
    summary:
      "Square for Restaurants is a payments-led POS with a free entry plan, per-location Plus and Premium plans, and integrated card processing, designed for fast self-serve setup.",
    excels: [
      "A free plan with no software fee beyond card processing, so small restaurants can start immediately",
      "Integrated card processing and Square hardware, including offline card payments",
      "Kitchen display included at no extra per-device fee on the Plus and Premium plans",
    ],
    whyVyfoo: [WHY.pricing, WHY.order, WHY.offline],
    rows: [
      { label: "Positioning", competitor: "Payments-led POS built for quick self-serve setup", vyfoo: V.markets },
      { label: "Hardware", competitor: "Works with iPad and Square hardware; printers, drawers, and routers are bought separately and are not part of the subscription", vyfoo: V.hardware },
      { label: "Pricing structure", competitor: "Per-location plans: Free (card processing only), Plus, and custom Premium; prices vary by country", vyfoo: V.pricing },
      { label: "Kitchen display", competitor: "Included on Plus and Premium; a per-device add-on on the Free plan", vyfoo: V.kds },
      { label: "Multi-location", competitor: "Multi-location management is part of the platform", vyfoo: V.multi },
      { label: "Offline operation", competitor: "Offline card payments are supported", vyfoo: V.offline },
    ],
    bestFitCompetitor: "Small and growing restaurants that want to start free and set up on their own around integrated payments.",
    bestFitVyfoo:
      "Restaurants that want order flow, recipe-based inventory, CRM, and a pickup display built into one plan, and that operate in India, the GCC, or Southeast Asia.",
    faqs: [
      {
        question: "Is Square's free plan cheaper than Vyfoo?",
        answer:
          "Square's Free plan has no software fee, with card processing charged per transaction and the kitchen display as a paid per-device add-on. Vyfoo's Starter is $1,100 per outlet per year with KDS, QR ordering, inventory, CRM, and reporting included. The better value depends on which modules you need.",
      },
      {
        question: "Does Vyfoo include a kitchen display like Square Plus?",
        answer:
          "Yes. Vyfoo's KDS is part of every plan, with station routing and a synced customer pickup screen.",
      },
      {
        question: "Can Vyfoo run on the devices I already own?",
        answer: "Yes. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based screens.",
      },
    ],
    sources: [
      { label: "Square for Restaurants", url: "https://squareup.com/us/en/point-of-sale/restaurants" },
      { label: "Square", url: "https://squareup.com/" },
    ],
  },
  {
    slug: "vyfoo-vs-lightspeed",
    altName: "Lightspeed Restaurant",
    shortName: "Lightspeed",
    best: true,
    relatedGuide: { label: "Toast vs. Lightspeed vs. Vyfoo: the three-way guide", href: "/blog/toast-vs-lightspeed-vs-vyfoo" },
    competitor: "Lightspeed Restaurant",
    summary:
      "Lightspeed Restaurant is a tiered cloud POS from a company that also serves retail and golf. Its kitchen display is billed per screen, and several other capabilities sit in higher tiers or add-ons.",
    excels: [
      "Depth in multi-location management and advanced inventory for operators on higher tiers",
      "Offline mode, with a local server option for uninterrupted trading",
      "Hotel-restaurant features such as multiple revenue centres and a PMS integration add-on",
    ],
    whyVyfoo: [WHY.pricing, WHY.hardware, WHY.order],
    rows: [
      { label: "Positioning", competitor: "Restaurant, retail, and golf POS under one company", vyfoo: V.markets },
      { label: "Hardware", competitor: "Built around iPad with compatible peripherals", vyfoo: V.hardware },
      { label: "Pricing structure", competitor: "Tiered plans (Starter, Essential, Premium, with Enterprise on request); the kitchen display is billed per screen and other modules are add-ons", vyfoo: V.pricing },
      { label: "Kitchen display", competitor: "Priced per screen per month", vyfoo: V.kds },
      { label: "Inventory", competitor: "Advanced inventory in higher tiers or as an add-on", vyfoo: V.inventory },
      { label: "Offline operation", competitor: "Offline mode, with a local server option", vyfoo: V.offline },
    ],
    bestFitCompetitor:
      "Operators who need advanced inventory, hotel-restaurant revenue centres, or a single vendor across restaurant and retail.",
    bestFitVyfoo:
      "Operators who want KDS, inventory, QR ordering, and CRM in a flat per-outlet plan rather than per-screen and add-on billing.",
    faqs: [
      {
        question: "How is Lightspeed's kitchen display priced compared with Vyfoo?",
        answer:
          "Lightspeed bills its kitchen display per screen per month. Vyfoo's KDS is included in every plan, alongside inventory, QR ordering, and CRM.",
      },
      {
        question: "Does Vyfoo work offline like Lightspeed?",
        answer:
          "Yes. Vyfoo's hybrid architecture keeps order entry running over the local network and syncs to the cloud when the connection returns.",
      },
      {
        question: "Which is better for a hotel restaurant?",
        answer:
          "Lightspeed publishes hotel-restaurant features such as revenue centres and a PMS integration add-on. Vyfoo runs several outlets in one property with consolidated reporting and exports settlement data to your finance system; PMS posting is scoped per property.",
      },
    ],
    sources: [{ label: "Lightspeed Restaurant", url: "https://www.lightspeedhq.com/" }],
  },
  {
    slug: "vyfoo-vs-posist",
    altName: "Posist (Restroworks)",
    shortName: "Posist",
    competitor: "Posist (Restroworks)",
    summary:
      "Restroworks, formerly Posist and rebranded in 2024, is a New Delhi-headquartered cloud platform for enterprise restaurant chains, franchises, and multi-brand operators. The company reports more than 25,000 restaurants across 52 countries.",
    excels: [
      "Enterprise-scale multi-brand, multi-format, and multi-country operations",
      "A wide module range: cloud POS, KDS, kiosks, queue management, call-centre panel, banquets, inventory and supply chain, and analytics",
      "An open API with a large integration catalogue",
    ],
    whyVyfoo: [WHY.pricing, WHY.selfServe, WHY.offline],
    rows: [
      { label: "Positioning", competitor: "Enterprise chains, franchise networks, and multi-brand groups", vyfoo: "Independent restaurants through 200+ outlet groups on one platform, with a self-serve free trial for single outlets" },
      { label: "Module breadth", competitor: "A broad suite spanning POS, KDS, kiosks, queue management, call-centre panel, banquets, inventory, supply chain, and analytics", vyfoo: "POS, KDS, QR ordering, Order Status Display, inventory, CRM, and reporting in one plan" },
      { label: "Pricing", competitor: "Per-user pricing model; quotes are provided through sales", vyfoo: V.pricing },
      { label: "Integrations", competitor: "Open API with a large integration catalogue", vyfoo: V.integrations },
      { label: "Regions", competitor: "Presence across the Middle East, Asia Pacific, North America, and Latin America (company-reported)", vyfoo: V.markets },
    ],
    bestFitCompetitor: "Large chains and franchise networks that need deep enterprise modules and a long integration catalogue.",
    bestFitVyfoo:
      "Independent restaurants and growing groups that want transparent per-outlet pricing, a self-serve start, and hybrid offline operation without a long enterprise procurement.",
    faqs: [
      { question: "Is Posist the same as Restroworks?", answer: "Yes. Posist rebranded as Restroworks in 2024." },
      {
        question: "How do Vyfoo and Restroworks differ on pricing?",
        answer:
          "Restroworks quotes pricing through sales on a per-user model. Vyfoo publishes a flat $1,100 per outlet per year for Starter (₹14,999 in India, excluding GST), with Growth priced per location and Enterprise by annual agreement.",
      },
      {
        question: "Which suits a growing restaurant group?",
        answer:
          "Restroworks targets enterprise-scale chains. Vyfoo scales from one outlet to 200+ on the same platform, with guided onboarding at Growth and tailored rollout playbooks at Enterprise.",
      },
    ],
    sources: [
      { label: "Restroworks", url: "https://www.restroworks.com/" },
      { label: "Posist", url: "https://www.posist.com/" },
    ],
  },
  {
    slug: "vyfoo-vs-petpooja",
    altName: "Petpooja",
    shortName: "Petpooja",
    competitor: "Petpooja",
    summary:
      "Petpooja is an India-origin restaurant POS and billing platform widely used across Indian restaurants, with GST-ready billing, KOT workflows, and ready-made delivery-aggregator integrations.",
    excels: [
      "India-native workflows: GST billing, KOT, and integrations with delivery aggregators such as Swiggy and Zomato",
      "A large installer and support network across India",
      "Entry-level plans aimed at small restaurants and cafés",
    ],
    whyVyfoo: [WHY.pricing, WHY.order, WHY.offline],
    rows: [
      { label: "Market focus", competitor: "India-first", vyfoo: V.markets },
      { label: "Plan structure", competitor: "Tiered plans: captain app, kitchen display, scan-and-order, and token management unlock in higher tiers; CRM, loyalty, and WhatsApp sit in marketing add-ons", vyfoo: V.pricing },
      { label: "Delivery aggregators", competitor: "Native Swiggy and Zomato integrations", vyfoo: "Aggregator connections are scoped per deployment with our integration team" },
      { label: "Pickup and token display", competitor: "Token management in higher tiers", vyfoo: "Order Status Display included in every plan" },
      { label: "Offline operation", competitor: "Local and offline-capable variants are offered", vyfoo: V.offline },
    ],
    bestFitCompetitor:
      "Single-outlet and small Indian restaurants that depend on native Swiggy and Zomato integrations and a local installer network.",
    bestFitVyfoo:
      "Restaurants and groups that want KDS, QR ordering, pickup display, inventory, and CRM in one flat plan, on the same platform across India and the GCC.",
    faqs: [
      {
        question: "Does Vyfoo integrate with Swiggy and Zomato like Petpooja?",
        answer:
          "Petpooja ships native aggregator integrations. Vyfoo's aggregator connections are scoped per deployment with our integration team.",
      },
      {
        question: "Does Vyfoo support GST billing?",
        answer:
          "Yes. Vyfoo includes configurable GST workflows, KOT generation, and restaurant billing for Indian operations.",
      },
      {
        question: "How does pricing compare with Petpooja?",
        answer:
          "Petpooja sells tiered plans that unlock modules such as the kitchen display and token management at higher tiers. Vyfoo's Starter (₹14,999 per outlet per year in India, excluding GST; $1,100 globally) includes POS, KDS, QR ordering, Order Status Display, inventory, CRM, and reporting for one outlet.",
      },
    ],
    sources: [
      { label: "Petpooja", url: "https://www.petpooja.com/" },
      { label: "Petpooja blog", url: "https://blog.petpooja.com/" },
    ],
  },
  {
    slug: "vyfoo-vs-foodics",
    altName: "Foodics",
    shortName: "Foodics",
    competitor: "Foodics",
    summary:
      "Foodics is a Riyadh-based restaurant management platform focused on the MENA region, including Saudi Arabia, the UAE, Egypt, and Kuwait.",
    excels: [
      "Saudi compliance: Foodics states its platform meets ZATCA e-invoicing requirements",
      "A regional product with local payments through Foodics Pay",
      "Foodics Black, a platform purpose-built for full-service dine-in restaurants",
    ],
    whyVyfoo: [WHY.pricing, WHY.hardware, WHY.offline],
    rows: [
      { label: "Market focus", competitor: "MENA-focused, headquartered in Riyadh", vyfoo: V.markets },
      { label: "Saudi e-invoicing", competitor: "States ZATCA e-invoicing compliance", vyfoo: "Configurable VAT workflows for the GCC; e-invoicing integrations are scoped per deployment" },
      { label: "Pricing", competitor: "Country-specific pricing pages with monthly plans and discounted annual billing; features vary by plan", vyfoo: V.pricing },
      { label: "Full-service dining", competitor: "Foodics Black targets full-service dine-in restaurants", vyfoo: "Table floor mapping, course hold-and-fire, seat and item splits, and audited voids and discounts" },
    ],
    bestFitCompetitor: "Saudi operators for whom ZATCA e-invoicing is the deciding requirement and who want a Riyadh-based vendor.",
    bestFitVyfoo:
      "Operators who want one flat plan covering KDS, Order Status Display, QR ordering, inventory, and CRM, on a platform that runs the same way in India, the GCC, and Southeast Asia.",
    faqs: [
      {
        question: "Does Vyfoo support ZATCA e-invoicing?",
        answer:
          "Vyfoo supports configurable VAT workflows in Saudi Arabia. E-invoicing integrations such as ZATCA are scoped per deployment, while Foodics states that its platform is ZATCA compliant.",
      },
      {
        question: "Which is better for Saudi Arabia?",
        answer:
          "If ZATCA e-invoicing is your deciding requirement, Foodics publishes compliance for it. If you want KDS, QR ordering, inventory, and CRM in one annual plan across several countries, Vyfoo fits.",
      },
      {
        question: "Does Vyfoo run on my existing hardware?",
        answer:
          "Yes. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based screens, including smart TVs.",
      },
    ],
    sources: [
      { label: "Foodics", url: "https://www.foodics.com/" },
      { label: "Foodics Black launch", url: "https://www.foodics.com/press/foodics-unveils-foodics-black-at-leap/" },
    ],
  },
  {
    slug: "vyfoo-vs-sapaad",
    altName: "Sapaad",
    shortName: "Sapaad",
    competitor: "Sapaad",
    summary:
      "Sapaad is a UAE-based cloud restaurant POS and management suite covering dine-in, takeaway, delivery, and online orders, with regional sites across the Middle East and Asia.",
    excels: [
      "Delivery management and delivery-app integration",
      "A modular suite spanning kitchen display, kiosks, CRM and loyalty, online ordering, and analytics",
      "A device-agnostic cloud POS that does not require proprietary hardware",
    ],
    whyVyfoo: [WHY.pricing, WHY.order, WHY.offline],
    rows: [
      { label: "Market focus", competitor: "UAE-based, with regional sites for the Middle East and Asia", vyfoo: V.markets },
      { label: "Packaging", competitor: "A modular suite; listings describe inventory, CRM, online ordering, and delivery call-centre as add-on modules", vyfoo: V.pricing },
      { label: "Hardware", competitor: "Device-agnostic; no proprietary hardware required", vyfoo: V.hardware },
      { label: "Delivery", competitor: "Delivery management and delivery-app integration are core strengths", vyfoo: "Aggregator connections are scoped per deployment; orders from any channel run through one KDS and reporting" },
      { label: "Order flow", competitor: "Kitchen display, kiosk, and CRM are modules of the suite", vyfoo: "One order flows through the KDS, pickup display, inventory, and HQ reporting in a single plan" },
    ],
    bestFitCompetitor:
      "Delivery-heavy operations in the Middle East and Asia that value Sapaad's delivery management and aggregator integrations.",
    bestFitVyfoo:
      "Operators who prefer one flat per-outlet plan with KDS, Order Status Display, QR ordering, inventory, and CRM included, plus hybrid offline operation.",
    faqs: [
      {
        question: "Is Vyfoo device-agnostic like Sapaad?",
        answer:
          "Yes. Both run without proprietary hardware. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based screens.",
      },
      {
        question: "Does Vyfoo have delivery integrations like Sapaad?",
        answer:
          "Sapaad lists delivery management and delivery-app integration as core features. Vyfoo's aggregator connections are scoped per deployment, and orders from any channel run through the same KDS and reporting.",
      },
      {
        question: "How does pricing differ from Sapaad?",
        answer:
          "Sapaad is sold as a modular suite on a pay-as-you-go style model. Vyfoo's Starter is a flat $1,100 per outlet per year with KDS, Order Status Display, QR ordering, inventory, CRM, and reporting included.",
      },
    ],
    sources: [
      { label: "Sapaad", url: "https://www.sapaad.com/" },
      { label: "Sapaad on Capterra", url: "https://www.capterra.com/p/143844/Sapaad/" },
    ],
  },
  {
    slug: "vyfoo-vs-touchbistro",
    altName: "TouchBistro",
    shortName: "TouchBistro",
    competitor: "TouchBistro",
    summary:
      "TouchBistro is an iPad-based restaurant POS aimed at independent and small-group restaurants. It sells add-ons such as Kitchen Display, Inventory Management, Online Ordering, Loyalty, and Reservations for an additional cost.",
    excels: [
      "Mature iPad full-service workflows, with hardware and payments bundles from one vendor",
      "Offline mode that keeps orders, KDS tickets, and offline payments running when the internet drops",
      "Add-on products for reservations, loyalty, and online ordering",
    ],
    whyVyfoo: [WHY.pricing, WHY.hardware, WHY.order],
    rows: [
      { label: "Positioning", competitor: "iPad-based POS for independent and small-group restaurants", vyfoo: V.markets },
      { label: "Hardware", competitor: "iPad-based, with restaurant-grade hardware available from TouchBistro", vyfoo: V.hardware },
      { label: "Pricing structure", competitor: "A software plan plus add-ons; Kitchen Display, Inventory Management, Online Ordering, Loyalty, and Reservations are paid add-ons", vyfoo: V.pricing },
      { label: "Offline operation", competitor: "Offline mode for orders, KDS tickets, and offline payments", vyfoo: V.offline },
    ],
    bestFitCompetitor:
      "Independent full-service restaurants standardized on iPad that want a mature, bundled hardware-and-payments setup.",
    bestFitVyfoo:
      "Operators who want KDS, inventory, QR ordering, and CRM included, and the freedom to mix iPads, Android, Windows, and smart TVs.",
    faqs: [
      {
        question: "Are TouchBistro's kitchen display and inventory included?",
        answer:
          "TouchBistro lists Kitchen Display, Inventory Management, Online Ordering, Loyalty, and Reservations as add-ons for an additional cost. Vyfoo's Starter includes KDS, inventory, QR ordering, and CRM.",
      },
      {
        question: "Does Vyfoo require iPads?",
        answer: "No. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based screens.",
      },
      {
        question: "Do both work offline?",
        answer:
          "Yes. TouchBistro offers an offline mode, and Vyfoo's hybrid architecture keeps order entry running over the local network and syncs when the connection returns.",
      },
    ],
    sources: [{ label: "TouchBistro", url: "https://www.touchbistro.com/" }],
  },
  {
    slug: "vyfoo-vs-revel",
    altName: "Revel Systems",
    shortName: "Revel",
    competitor: "Revel Systems",
    summary:
      "Revel Systems is an iPad-based hybrid cloud POS for restaurants and retail, aimed at multi-location and franchise operators.",
    excels: [
      "Enterprise multi-location control and franchise reporting, with deep customization",
      "A hybrid architecture with networked on-site devices that supports offline continuity",
      "Kiosk, KDS, and customer-facing display configurations, plus integrations such as QuickBooks",
    ],
    whyVyfoo: [WHY.pricing, WHY.hardware, WHY.order],
    rows: [
      { label: "Positioning", competitor: "iPad-based POS for restaurants and retail, aimed at multi-location and franchise operators", vyfoo: "From one outlet to 200+, with a self-serve free trial for single outlets and guided rollout for groups" },
      { label: "Hardware", competitor: "iOS-based terminals; Revel sells preconfigured compatible hardware", vyfoo: V.hardware },
      { label: "Pricing", competitor: "Quote-based enterprise pricing", vyfoo: V.pricing },
      { label: "Offline operation", competitor: "Hybrid architecture with offline mode", vyfoo: V.offline },
      { label: "Integrations", competitor: "Integrations such as QuickBooks", vyfoo: V.integrations },
    ],
    bestFitCompetitor:
      "Enterprise operators standardized on iPad that want deep customization across restaurant and retail formats.",
    bestFitVyfoo:
      "Restaurant-focused operators who want transparent per-outlet pricing, device flexibility, and one connected order flow.",
    faqs: [
      {
        question: "Does Vyfoo require iPads like Revel?",
        answer:
          "No. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and browser-based screens, so you can mix devices.",
      },
      {
        question: "How is pricing different from Revel?",
        answer:
          "Revel provides quote-based pricing. Vyfoo publishes a flat $1,100 per outlet per year for Starter; Growth is priced per location and Enterprise by annual agreement.",
      },
      {
        question: "Which is better for franchises?",
        answer:
          "Revel targets franchise and multi-location operators with deep customization. Vyfoo's Enterprise tier covers 10 to 200+ outlets with HQ menu publishing, custom role hierarchies, tailored rollout playbooks, and priority SLAs.",
      },
    ],
    sources: [{ label: "Revel Systems", url: "https://www.revelsystems.com/" }],
  },
];

export function getComparisonBySlug(slug: string) {
  return comparisons.find((c) => c.slug === slug);
}

/** Search-facing copy for a comparison page: "alternative" and "vs" intent in one title. */
export function comparisonSeo(c: Comparison) {
  return {
    title: `${c.best ? "Best " : ""}${c.altName} Alternative (${COMPARISON_YEAR}) | Vyfoo vs. ${c.shortName}${c.titleSuffix ?? ""}`,
    h1: `${c.altName} alternative: Vyfoo vs. ${c.shortName}`,
    description: `Looking for a ${c.altName} alternative? Compare Vyfoo and ${c.shortName} on pricing structure, hardware, kitchen display, and offline operation.`,
  };
}
