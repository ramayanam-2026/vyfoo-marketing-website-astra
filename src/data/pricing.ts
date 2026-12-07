import { urls } from "../lib/urls";

export type PricingRegion = "global" | "india";

/** Starter is billed annually only; there is no monthly price. */
export const starterPrice = {
  global: { price: "$1,100", note: "/year per outlet", tax: "", setup: "$0 setup fee", amount: "1100.00", currency: "USD", spoken: "$1,100 per outlet per year" },
  india: { price: "₹14,999", note: "/year per outlet, excl. GST", tax: "excl. GST", setup: "₹0 setup fee", amount: "14999.00", currency: "INR", spoken: "₹14,999 per outlet per year, excluding GST" },
} as const;

export interface PricingTier {
  id: "starter" | "growth" | "enterprise";
  name: string;
  price: string;
  priceNote: string;
  buyer: string;
  positioning: string;
  included: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export function getPricingTiers(region: PricingRegion = "global"): PricingTier[] {
  const starter = starterPrice[region];
  return [
    {
      id: "starter",
      name: "Starter — Vyfoo Complete",
      price: starter.price,
      priceNote: starter.note,
      buyer: "Independent restaurants, cafés, and single-outlet operators",
      positioning:
        `The all-inclusive restaurant OS for one outlet. One annual price, a ${starter.setup}, and a 30-day money-back guarantee.`,
      included: [
        "Restaurant POS and billing",
        "Kitchen Display System",
        "QR ordering",
        "Order Status Display",
        "Inventory and recipes",
        "Restaurant CRM",
        "Reporting",
        "Staff mobile POS",
        "WhatsApp order notifications",
        "Setup and training",
      ],
      ctaLabel: "Start Free Trial",
      ctaHref: urls.startTrial,
    },
    {
      id: "growth",
      name: "Growth",
      price: "Per-location",
      priceNote: "volume pricing for multi-outlet groups",
      buyer: "Restaurant groups with 2–10 outlets",
      positioning:
        "Built for 2–10 outlets with centralized HQ menu publishing, cross-store analytics, and guided onboarding.",
      included: [
        "Everything in Starter, at every outlet",
        "Centralized HQ menu publishing",
        "Cross-store analytics and outlet comparison",
        "Regional tax configuration per outlet",
        "Guided onboarding across locations",
      ],
      ctaLabel: "Book a Demo",
      ctaHref: urls.bookDemo,
      featured: true,
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "Custom",
      priceNote: "annual agreement for 10 to 200+ outlets",
      buyer: "Franchises and restaurant groups with 10 to 200+ outlets",
      positioning:
        "Tailored rollout playbooks, dedicated onboarding engineering, custom role hierarchies, and priority SLAs on a custom annual agreement.",
      included: [
        "Everything in Growth",
        "Tailored rollout playbooks",
        "Dedicated onboarding engineering",
        "Custom role hierarchies",
        "Priority SLAs",
        "Custom annual agreement",
      ],
      ctaLabel: "Contact Enterprise Sales",
      ctaHref: urls.talkToSales,
    },
  ];
}

/** Global tiers (kept as a named export for existing imports). */
export const pricingTiers = getPricingTiers("global");

export function getStarterOfferTerms(region: PricingRegion = "global") {
  return [
    "No credit card required for the free trial",
    starterPrice[region].setup,
    "One annual price, with no monthly billing",
    "30-day money-back guarantee on your first paid Starter subscription",
  ];
}

/** Global terms (kept as a named export for existing imports). */
export const starterOfferTerms = getStarterOfferTerms("global");

export const pricingFaqs = [
  {
    question: "Is there a monthly plan?",
    answer:
      "No. Starter is billed annually: $1,100 per outlet per year globally and ₹14,999 per outlet per year in India, excluding GST.",
  },
  {
    question: "Is a credit card required for the trial?",
    answer: "No. You can start the Starter free trial without entering a credit card.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. Move from Starter to Growth or Enterprise whenever you add outlets. Talk to our team and we will plan the upgrade with you.",
  },
  {
    question: "What determines Growth and Enterprise pricing?",
    answer:
      "Growth is priced per location, with volume pricing across 2–10 outlets. Enterprise is a custom annual agreement for 10 to 200+ outlets, shaped by rollout scope, onboarding engineering, and SLA requirements.",
  },
  {
    question: "Is support included?",
    answer:
      "Setup and training are included with Starter. Enterprise adds dedicated onboarding engineering and priority SLAs.",
  },
];
