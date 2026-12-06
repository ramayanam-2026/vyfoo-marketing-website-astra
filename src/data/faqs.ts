export interface Faq {
  question: string;
  answer: string;
}

export const homepageFaqs: Faq[] = [
  {
    question: "What is Vyfoo?",
    answer:
      "Vyfoo is a restaurant operating system: one platform for POS billing, kitchen display, QR ordering, pickup status screens, inventory and recipes, CRM, and multi-outlet reporting, built for single restaurants and growing groups.",
  },
  {
    question: "How is a Restaurant OS different from a standalone POS?",
    answer:
      "A standalone POS takes the order and the payment. Vyfoo connects that same order to the kitchen display, the customer's pickup screen, inventory deduction, and headquarters reporting, so one order updates every part of the operation without separate tools stitched together.",
  },
  {
    question: "Can Vyfoo support multiple outlets?",
    answer:
      "Yes. Growth (2–10 outlets) and Enterprise (10 to 200+ outlets) add centralized HQ menu publishing, cross-store analytics, and role hierarchies on top of the same platform a single outlet runs on.",
  },
  {
    question: "What happens when internet connectivity fails?",
    answer:
      "Terminals keep taking orders over the venue's local network, and everything synchronizes to the cloud automatically when the connection returns. Your deployment plan defines which devices, such as POS terminals, kitchen screens and printers, share the local link.",
  },
  {
    question: "Which hardware is supported?",
    answer:
      "Vyfoo runs on iPads, Android POS terminals, Windows touchscreens, and any browser-enabled screen, including smart TVs for kitchen and pickup displays, with thermal printers for kitchen tickets and receipts.",
  },
  {
    question: "Does Vyfoo include a kitchen display?",
    answer:
      "Yes. The Kitchen Display System is part of every plan, with station routing and live status that flows to the customer pickup screen.",
  },
  {
    question: "Does Vyfoo support QR ordering?",
    answer:
      "Yes. Table-linked QR menus let guests browse and order from their phones, and those orders enter the same kitchen and billing flow as counter orders.",
  },
  {
    question: "How does restaurant inventory work?",
    answer:
      "Inventory is recipe-based: each sale deducts the ingredients in that dish, so stock levels and variance reports reflect what was actually sold.",
  },
  {
    question: "What does the Starter plan include?",
    answer:
      "Starter costs $1,100 per outlet per year (₹14,999 in India, excluding GST) and includes POS, KDS, QR ordering, Order Status Display, inventory and recipes, CRM, reporting, and staff mobile POS for one outlet, with a $0 setup fee and a 30-day money-back guarantee. There is no monthly price.",
  },
  {
    question: "Is a credit card required for the trial?",
    answer: "No. You can start the free trial without a credit card.",
  },
  {
    question: "Is Vyfoo suitable for QSRs and cloud kitchens?",
    answer:
      "Yes. QSRs run fast counter entry, combos, and token pickup screens; cloud kitchens use the KDS as a shared production queue with brand-wise reporting. See the QSR and Cloud Kitchen solution pages.",
  },
  {
    question: "How does implementation work?",
    answer:
      "Rollouts run in five stages: discovery, data and menu preparation, configuration and hardware validation, staff training and pilot, then rollout and review. Single outlets can self-serve from the free trial; groups get guided onboarding.",
  },
  {
    question: "What integrations are available?",
    answer:
      "Vyfoo exports to CSV and Excel today. ERP, accounting, delivery-aggregator, and PMS connections are scoped per deployment with our team; the Integrations page has the current picture.",
  },
  {
    question: "What security information is available?",
    answer:
      "Data is encrypted in transit and at rest, access is role-based, and each restaurant's data is isolated to its own account. We do not claim third-party certifications such as SOC 2 or PCI DSS for Vyfoo as a whole; the Security page covers the architecture.",
  },
];
