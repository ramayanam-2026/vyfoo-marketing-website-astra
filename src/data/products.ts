import type { Faq } from "./faqs";

export interface ProductModule {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  capabilities: string[];
  /** How the module connects to the rest of the order flow. */
  flow: string;
  /** Which plans include it. */
  availability: string;
  /** Meta description for search results (135-155 characters). */
  metaDescription: string;
  /** Optional 40-50 word answer-first summary shown under the H1. */
  answer?: string;
  faqs: Faq[];
}

export const productModules: ProductModule[] = [
  {
    slug: "restaurant-pos",
    metaDescription: "Restaurant POS for fast order entry, split bills, and GST, VAT, or sales tax, connected to the kitchen display. Runs on iPad, Android, and Windows.",
    name: "Restaurant POS",
    shortName: "POS",
    tagline: "Order entry and billing built for real restaurant floors.",
    description:
      "The counter and table-side system staff use to take orders, run payments, and close out the shift, connected to the kitchen and the back office instead of standing alone.",
    capabilities: [
      "Table-based dine-in order entry with live table states",
      "Takeaway and delivery order workflows",
      "Split bills by seat or item, plus itemized discounts",
      "Configurable GST, VAT, and sales-tax calculation",
      "KOT generation sent straight to the kitchen",
      "Staff mobile POS for tableside ordering",
      "Role-based access with manager PINs for discounts and voids",
    ],
    flow: "Every order entered at the POS appears on the kitchen display, moves to Ready on the pickup screen, deducts recipe ingredients, and rolls up into HQ reporting.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "What order types does the Vyfoo POS handle?",
        answer:
          "Dine-in with table management, takeaway, and delivery orders, plus QR orders placed by guests, all in the same order stream.",
      },
      {
        question: "Can I split bills and apply discounts?",
        answer:
          "Yes. Split a bill by seat or by item and apply itemized discounts, with role-based permissions and manager PINs controlling who may discount or void.",
      },
      {
        question: "Which devices can run the POS?",
        answer:
          "iPads, Android POS terminals, and Windows touchscreens, with thermal printers for kitchen tickets and receipts.",
      },
    ],
  },
  {
    slug: "kitchen-display-system",
    metaDescription: "Kitchen display system that replaces paper tickets with a live, station-routed queue. Timers, bump actions, and a pickup screen keep the line moving.",
    name: "Kitchen Display System",
    shortName: "KDS",
    tagline: "Replace the paper ticket rail with a live kitchen queue.",
    description:
      "Orders placed at the counter or through QR ordering reach kitchen screens the moment they are fired, with status updates that flow back to the front of house automatically.",
    capabilities: [
      "Digital tickets replace printed dockets",
      "Live queue across every kitchen station",
      "Station routing so each item reaches the right screen",
      "New, preparing, and ready statuses with live timers",
      "Bump actions that update the customer pickup display",
      "Modifier and allergy notes shown on every ticket",
    ],
    flow: "Orders arrive from the POS and QR ordering in real time. Bumping a ticket moves the order to Ready on the Order Status Display.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "Does the KDS replace printed kitchen tickets?",
        answer:
          "Yes. Tickets appear on kitchen screens the moment an order is fired. Thermal printers stay available for any station that still wants paper.",
      },
      {
        question: "Can different stations see different items?",
        answer:
          "Yes. Station routing sends each item to the right screen, such as grill, pizza, or bar, so cooks see only what they prepare.",
      },
      {
        question: "Do I need special KDS hardware?",
        answer:
          "No. The KDS runs in the browser on tablets, Android devices, Windows touchscreens, or smart TVs.",
      },
    ],
  },
  {
    slug: "qr-ordering",
    metaDescription: "Table-linked QR ordering that sends guest orders straight into the kitchen and billing flow, with no app to download. Included in every Vyfoo plan.",
    name: "QR Ordering",
    shortName: "QR Ordering",
    tagline: "Table-linked menus guests can browse and order from directly.",
    description:
      "A QR code at the table opens a mobile menu tied to that table, feeding the same operational order flow as a counter order rather than a disconnected side system.",
    capabilities: [
      "Table-linked QR menus that open in the guest's phone browser",
      "Mobile menu browsing, modifiers, cart, and ordering",
      "Orders enter the same kitchen and billing flow as counter orders",
      "Guest details captured for the restaurant CRM",
      "One menu managed in one place for every channel",
    ],
    flow: "A QR order is a normal Vyfoo order: it lands on the KDS, appears on the pickup screen, and deducts inventory like any counter order.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "Do guests need to download an app?",
        answer: "No. The QR code opens the menu in the phone's browser.",
      },
      {
        question: "How do QR orders reach the kitchen?",
        answer:
          "A QR order is a normal Vyfoo order. It lands on the KDS, shows on the pickup screen, and deducts inventory exactly as a counter order does.",
      },
      {
        question: "Is QR ordering included in the Starter plan?",
        answer: "Yes. QR ordering is part of Starter and every other plan.",
      },
    ],
  },
  {
    slug: "order-status-display",
    metaDescription: "Order status display that shows customers when their order is ready, synced to kitchen bump actions. Runs on any browser, smart TV, or tablet screen.",
    name: "Order Status Display",
    shortName: "OSDS",
    tagline: "Let customers see when their order is ready, without asking.",
    description:
      "A browser-based display for a counter screen, tablet, or smart TV that shows live preparing and ready status by order number, reducing crowding at the pickup counter.",
    capabilities: [
      "Browser-based customer-facing display for counters, tablets, and smart TVs",
      "Preparing and Ready columns by order number",
      "Live order-ready pickup display synced directly to KDS bump actions",
      "No extra app or proprietary hardware: any browser-enabled screen works",
    ],
    flow: "When the kitchen bumps a ticket on the KDS, the order number moves from Preparing to Ready on the pickup screen.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "How does the pickup screen know an order is ready?",
        answer:
          "It is synced directly to KDS bump actions. When the kitchen bumps a ticket, the order number moves to Ready.",
      },
      {
        question: "What screens can show the Order Status Display?",
        answer:
          "Any browser-enabled screen, including smart TVs, tablets, and counter-facing monitors.",
      },
      {
        question: "Is the Order Status Display included in the plan?",
        answer: "Yes. It is included in Starter and every other plan.",
      },
    ],
  },
  {
    slug: "inventory-management",
    metaDescription: "Restaurant inventory software with recipe-level stock deduction on every sale, waste logging, and variance tracking, so stock matches what you sold.",
    name: "Inventory & Recipes",
    shortName: "Inventory",
    tagline: "Connect what is sold to what is actually in stock.",
    description:
      "Recipe-linked inventory deducts a sold dish's ingredients automatically, giving you a more accurate read on stock levels and variance than a till-only system.",
    capabilities: [
      "Recipe-level stock deduction on every sale",
      "Live stock levels by ingredient and SKU",
      "Waste logging and variance tracking against theoretical usage",
      "Purchase and supplier management",
      "Perishable and batch-level tracking for cafés, bakeries, and bars",
    ],
    flow: "Each sale deducts the recipe's ingredients, and the result feeds variance and margin reporting for every outlet.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "How does recipe-based deduction work?",
        answer:
          "Each menu item links to a recipe. When it sells, Vyfoo deducts the recipe's ingredient quantities, so stock reflects actual sales rather than periodic counts alone.",
      },
      {
        question: "What is inventory variance?",
        answer:
          "It is the gap between the stock your sales say you should have used and the stock you actually count. Vyfoo calculates the theoretical side automatically so the gap is visible.",
      },
      {
        question: "Is inventory included in the Starter plan?",
        answer: "Yes. Inventory and recipes are included in Starter and every other plan.",
      },
    ],
  },
  {
    slug: "multi-outlet-management",
    metaDescription: "Multi-outlet restaurant management: central menu publishing, cross-store analytics, role hierarchies, and per-outlet tax settings for 2 to 200+ outlets.",
    name: "Multi-Outlet Management",
    shortName: "Multi-Outlet",
    tagline: "One operating model across every location.",
    description:
      "Centralized menu publishing and configuration with store-level visibility, so a growing group is not reconciling five different spreadsheets to understand how the business performs.",
    capabilities: [
      "Centralized HQ menu publishing across outlets",
      "Cross-store analytics with outlet-by-outlet comparison",
      "Role hierarchies for headquarters and outlet managers",
      "Regional tax and currency configuration per outlet",
      "One platform from 2 outlets to 200+",
    ],
    flow: "Every outlet runs the same platform, so HQ reporting rolls up from the same transactions that run each floor.",
    availability: "Included with Growth (2–10 outlets) and Enterprise (10 to 200+ outlets).",
    faqs: [
      {
        question: "How many outlets can Vyfoo manage?",
        answer:
          "Growth is built for 2–10 outlets and Enterprise for 10 to 200+ outlets, all on the same platform.",
      },
      {
        question: "Can headquarters publish one menu to every outlet?",
        answer:
          "Yes. Menus are published centrally from HQ and outlets receive them without re-keying.",
      },
      {
        question: "Is Multi-Outlet Management included in the Starter plan?",
        answer:
          "Starter covers a single outlet. Multi-outlet management comes with Growth and Enterprise.",
      },
    ],
  },
  {
    slug: "restaurant-reporting",
    metaDescription: "Restaurant reporting on sales, order volume, product mix, and staff, drawn from the same transactions that run the floor, with CSV and Excel exports.",
    name: "Restaurant Reporting",
    shortName: "Reporting",
    tagline: "See sales, volume, and performance without waiting on a spreadsheet.",
    description:
      "Sales, order volume, and product performance reporting drawn from the same transaction data that runs the floor, with no separate export to reconcile by hand.",
    capabilities: [
      "Sales, order volume, and average order value",
      "Product performance and menu mix",
      "Staff and payment reports",
      "Cross-outlet comparison for groups",
      "CSV and Excel exports",
    ],
    flow: "Reports draw on the same transactions the POS, KDS, and inventory write, so every number ties back to an order.",
    availability: "Included in every Vyfoo plan; cross-outlet comparison comes with Growth and Enterprise.",
    faqs: [
      {
        question: "What reports does Vyfoo include?",
        answer:
          "Sales, order volume, average order value, product performance, staff reports, and payment reports, all from the same transaction data that runs the floor.",
      },
      {
        question: "Can I export reports?",
        answer: "Yes. Reports export to CSV and Excel for finance and accounting.",
      },
      {
        question: "Do reports update during service?",
        answer:
          "Yes. Reports draw on live transaction data, so you see the day as it happens instead of in a next-day rollup.",
      },
    ],
  },
  {
    slug: "hybrid-offline-pos",
    metaDescription: "Hybrid offline POS that keeps taking orders over the local network when the internet drops, then syncs to the cloud automatically when it returns.",
    name: "Hybrid & Offline POS",
    shortName: "Offline POS",
    tagline: "A connectivity drop should not stop the counter from taking orders.",
    description:
      "Vyfoo's hybrid architecture keeps order entry running over the venue's local network during an internet outage and synchronizes everything to the cloud when connectivity returns.",
    capabilities: [
      "Order entry continues over the venue's local network when the internet drops",
      "Orders are stored securely on the device during an outage",
      "Automatic synchronization to the cloud when connectivity returns",
      "Per-terminal sync status visible to managers",
    ],
    flow: "Online, terminals sync to the cloud as orders happen. Offline, they work over the local network and queue data. Back online, the queue synchronizes automatically and HQ reporting catches up. Your deployment plan defines which devices share the local link.",
    availability: "Included in every Vyfoo plan.",
    answer:
      "Vyfoo's hybrid and offline POS keeps taking orders over the venue's local network when the internet drops, stores them securely on the device, and syncs to the cloud automatically when the connection returns. Each terminal reports its sync status, so managers can see what is queued.",
    faqs: [
      {
        question: "What happens when the internet goes down?",
        answer:
          "Terminals keep taking orders over the venue's local network and store them securely on the device. When the connection returns, everything syncs to the cloud automatically.",
      },
      {
        question: "How do I know whether a terminal has synced?",
        answer:
          "Each terminal reports its sync status, so managers can see what is queued and what has reached the cloud.",
      },
      {
        question: "Does offline mode need special hardware?",
        answer:
          "No. It runs on the same iPads, Android devices, and Windows touchscreens as the rest of Vyfoo, connected over the venue's local network.",
      },
    ],
  },
  {
    slug: "restaurant-crm",
    metaDescription: "Restaurant CRM that builds guest records and order history from every counter and QR order, with WhatsApp order notifications. Your data stays yours.",
    name: "Restaurant CRM",
    shortName: "CRM",
    tagline: "Know who is ordering, without a separate loyalty tool.",
    description:
      "Customer records and order history captured through counter and QR orders, so repeat guests and order patterns are visible in one place.",
    capabilities: [
      "Guest records created from counter and QR orders",
      "Order history for every guest",
      "WhatsApp order notifications",
      "Guest data owned by the restaurant and never sold by Vyfoo",
    ],
    flow: "Every POS and QR order adds to the guest's history, so the CRM stays current without manual entry.",
    availability: "Included in every Vyfoo plan.",
    faqs: [
      {
        question: "Where does guest data come from?",
        answer:
          "Guest records are built from orders placed at the POS and through QR ordering, so every order adds to the guest's history.",
      },
      {
        question: "Does Vyfoo send WhatsApp messages?",
        answer: "Vyfoo supports WhatsApp order notifications for guests.",
      },
      {
        question: "Who owns the guest data?",
        answer:
          "You do. Vyfoo processes guest data on your behalf and never sells it to third parties or competing aggregators.",
      },
    ],
  },
];

export function getProductBySlug(slug: string) {
  return productModules.find((p) => p.slug === slug);
}
