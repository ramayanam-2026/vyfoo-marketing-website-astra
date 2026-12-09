import type { Faq } from "./faqs";

/** Partner commission range, as a percentage of subscription revenue. */
export const PARTNER_RATE_MIN = 15;
export const PARTNER_RATE_MAX = 40;

/** Where every "Become a Partner" button goes: the contact form with Partners preselected. */
export const PARTNER_APPLY_HREF = "/contact?topic=partners#message";

/** Shared by the contact form's partner fields and the persona cards below. */
export const partnerBusinessTypes = [
  { value: "pos-hardware-dealer", label: "POS hardware or printer dealer" },
  { value: "fnb-consultant", label: "Restaurant or F&B consultant" },
  { value: "accountant", label: "Accountant or accounting firm" },
  { value: "hospitality-agency", label: "Hospitality marketing agency" },
  { value: "other", label: "Other" },
];

export const partnerPersonas = [
  {
    title: "POS hardware and printer dealers",
    text: "Your customers already need terminals, printers, and screens. Vyfoo runs on iPads, Android terminals, Windows touchscreens, and smart TVs, so it fits the hardware you already sell and install.",
  },
  {
    title: "Restaurant and F&B consultants",
    text: "Recommend one platform for the whole operation: POS, kitchen display, QR ordering, inventory, CRM, and reporting, instead of stitching separate tools together for every client.",
  },
  {
    title: "Accountants and accounting firms",
    text: "Give clients configurable GST, VAT, and sales-tax workflows, recipe-level inventory, and reports that export to CSV and Excel, and earn every year they stay.",
  },
  {
    title: "Hospitality marketing agencies",
    text: "Add restaurant operations to your services. QR ordering and a built-in restaurant CRM give your clients digital ordering and guest records from day one.",
  },
];

export const partnerSteps = [
  {
    title: "Apply",
    text: "Choose Partners on our contact form and tell us about your business: what you do, where you work, and roughly how many restaurants you serve.",
  },
  {
    title: "Get approved",
    text: `Our team reviews your application, confirms your commission rate (${PARTNER_RATE_MIN}% to ${PARTNER_RATE_MAX}%), and sends your partner agreement.`,
  },
  {
    title: "Refer and earn",
    text: "Bring restaurants to Vyfoo. You earn commission on their subscription, and again every year they stay.",
  },
];

export const partnerBenefits = [
  {
    title: "Earn every year",
    text: "Commission is recurring. Each annual renewal pays you again for as long as the restaurant stays with Vyfoo.",
  },
  {
    title: "One simple price to quote",
    text: "One annual price covers POS, kitchen display, QR ordering, Order Status Display, inventory, CRM, and reporting, so you quote one number instead of a stack of modules.",
  },
  {
    title: "Fits the hardware restaurants own",
    text: "Vyfoo runs on iPads, Android terminals, Windows touchscreens, smart TVs, and thermal printers, so there is no hardware swap to sell first.",
  },
  {
    title: "An easy first conversation",
    text: "Any restaurant can start a free trial with no credit card, so you can put the product in their hands before they commit.",
  },
];

export const partnerFaqs: Faq[] = [
  {
    question: "How much can partners earn?",
    answer: `Partners earn between ${PARTNER_RATE_MIN}% and ${PARTNER_RATE_MAX}% commission on the subscription revenue from the restaurants they bring to Vyfoo. Your rate is confirmed when your application is approved.`,
  },
  {
    question: "Is the commission recurring?",
    answer:
      "Yes. You earn on each annual subscription and again every year the restaurant stays with Vyfoo.",
  },
  {
    question: "Who can become a partner?",
    answer:
      "Resellers and affiliates who sell or recommend restaurant software, such as POS hardware and printer dealers, restaurant and F&B consultants, accountants and accounting firms, and hospitality marketing agencies.",
  },
  {
    question: "How do I apply?",
    answer:
      "Use the Become a Partner button. It opens our contact form with Partners already selected. Tell us about your business and our team will reply by email.",
  },
  {
    question: "What do restaurants pay, and what is the commission based on?",
    answer:
      "Starter is $1,100 per outlet per year globally and ₹14,999 per outlet per year in India, excluding GST, with Growth and Enterprise priced per location or by agreement. Commission is based on the subscription fees from the restaurants you bring, excluding taxes.",
  },
  {
    question: "When and how are partners paid?",
    answer:
      "The payout schedule, how referrals are attributed to you, and the other program terms are set out in the partner agreement we send when your application is approved.",
  },
];
