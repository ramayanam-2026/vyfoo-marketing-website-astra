import type { Faq } from "./faqs";

export interface Solution {
  slug: string;
  name: string;
  category: "enterprise" | "specialized";
  buyer: string;
  headline: string;
  problem: string;
  focusAreas: string[];
  mappedCapabilities: { module: string; href: string; note: string }[];
  /** Direct statement about adjacent-system connections for this operating model. */
  integrationNote?: string;
  /** Meta description when the page has no full `seo` override (135-155 characters). */
  metaDescription?: string;
  /** Overrides for the page title, meta description, and H1 (defaults are derived from name and headline). */
  seo?: { title: string; description: string; h1: string };
  /** Extra content sections. Strings may contain trusted inline HTML (links). */
  sections?: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: Faq[];
}

export const solutions: Solution[] = [
  {
    slug: "qsr",
    name: "Quick Service Restaurants",
    category: "specialized",
    buyer: "QSR owners and operations managers running high-volume counter service",
    headline: "Built for the speed of a QSR counter.",
    problem:
      "QSR margins depend on throughput. A slow order screen, a kitchen that cannot see combos clearly, or a pickup counter that crowds up at peak all cost real turns per hour.",
    focusAreas: [
      "Fast order entry built for repeat, high-frequency transactions",
      "Combo and modifier workflows",
      "Station-routed kitchen tickets that stay readable at peak load",
      "Token pickup screens that keep customers out of the counter queue",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "fast counter order entry" },
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "live ticket visibility during rushes" },
      { module: "Order Status Display", href: "/features/order-status-display", note: "token pickup screens" },
    ],
    seo: {
      title: "QSR POS & Fast Food Restaurant Software for Chains | Vyfoo",
      description: "QSR POS and fast food restaurant software for chains: fast counter ordering, station-routed kitchen displays, token pickup screens, and HQ menu control.",
      h1: "QSR POS and fast food restaurant software built for counter speed.",
    },
    sections: [
      {
        heading: "QSR POS built for quick service restaurant counters",
        paragraphs: [
          "A quick service restaurant lives or dies on throughput. A QSR POS needs fast repeat order entry, clear combos and modifiers, and a kitchen that sees every ticket in the right order. Vyfoo's POS feeds station-routed kitchen displays, and token pickup screens move customers away from the counter, so each order goes from tap to handoff without paper or shouting.",
        ],
        bullets: [
          "Fast counter entry for repeat, high-frequency orders",
          "Combo and modifier workflows",
          "Station-routed kitchen tickets with live timers",
          "Token pickup screens synced to kitchen bump actions",
        ],
      },
      {
        heading: "Enterprise QSR chains and high-volume counters",
        paragraphs: [
          "For chains, the hard part is consistency at scale: the same menu, pricing, and process at every counter, with visibility for headquarters. Vyfoo's Growth plan covers 2 to 10 outlets and Enterprise covers 10 to 200+ outlets, on the same platform a single counter runs on.",
          "High-volume counters also need resilience. If the internet fails at the peak of lunch, terminals keep taking orders over the local network and sync to the cloud when the connection returns. Read how <a href='/features/hybrid-offline-pos'>hybrid and offline POS</a> works.",
        ],
        bullets: [
          "HQ menu publishing so every outlet serves the same menu at the same prices",
          "Cross-store analytics that compare outlets on sales, order volume, and product mix",
          "Custom role hierarchies that separate head office control from outlet control",
          "Tailored rollout playbooks and dedicated onboarding engineering with Enterprise",
          "Hardware flexibility: iPads, Android terminals, Windows touchscreens, and smart TVs",
        ],
      },
      {
        heading: "Fast food restaurant software that keeps the line moving",
        paragraphs: [
          "Fast food restaurant software should shorten the path from order to handoff and make stock visible at high volume. Vyfoo's kitchen display gives every station its own queue with timers, recipe-based inventory deducts ingredients on every sale, and reporting shows sales and product mix by outlet. See the <a href='/features/kitchen-display-system'>Kitchen Display System</a>, the <a href='/features/multi-outlet-management'>multi-outlet tools</a>, and <a href='/pricing'>pricing</a>.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does Vyfoo speed up a QSR counter?",
        answer:
          "Fast order entry with combos and modifiers, station-routed kitchen tickets, and token pickup screens that keep customers away from the counter.",
      },
      {
        question: "Can customers see when their order is ready?",
        answer:
          "Yes. The Order Status Display shows preparing and ready order numbers on any browser-enabled screen, synced to KDS bump actions.",
      },
      {
        question: "Does Vyfoo work for a multi-store QSR brand?",
        answer:
          "Yes. Growth and Enterprise add HQ menu publishing and cross-store analytics for chains from 2 to 200+ outlets.",
      },
      {
        question: "What is a QSR POS system?",
        answer:
          "A QSR POS system is point-of-sale software built for quick service restaurants, where speed matters most. It combines fast counter ordering, combos and modifiers, kitchen display routing, and pickup screens so an order moves from the counter to the customer in as few steps as possible.",
      },
      {
        question: "What should a QSR EPOS system include?",
        answer:
          "A QSR EPOS system should include quick order entry with combos, a kitchen display that routes each item to its station, customer pickup screens, offline continuity, and reporting across outlets. Vyfoo includes these, and its POS runs on iPads, Android terminals, and Windows touchscreens.",
      },
      {
        question: "What is the best QSR software for large enterprise chains?",
        answer:
          "The right fit depends on your chain, so compare four things: counter and kitchen throughput, central menu and pricing control across outlets, how the system behaves offline, and the pricing model. Vyfoo's Enterprise tier covers 10 to 200+ outlets with HQ menu publishing, custom role hierarchies, tailored rollout playbooks, and priority SLAs. Our comparison pages show how it differs from other platforms.",
      },
      {
        question: "Can fast food restaurant software keep working offline?",
        answer:
          "It can if it is built for it. Vyfoo's hybrid architecture lets terminals keep taking orders over the venue's local network during an outage and syncs everything to the cloud when the connection returns.",
      },
    ],
  },
  {
    slug: "cafe",
    name: "Cafés & Bakeries",
    category: "specialized",
    buyer: "Café and bakery owners managing a morning rush and perishable stock",
    headline: "Handle the morning rush without losing track of what is left in the case.",
    problem:
      "Cafés live on a short, intense rush window, heavy drink customization, and perishable stock that spoils if it is not tracked closely, which is different pressure from a QSR or a fine-dining floor.",
    focusAreas: [
      "Counter speed during the morning rush",
      "Drink modifiers that reach the bar without a verbal relay",
      "Espresso and pastry items routed to separate screens from one order",
      "Recipe-based stock tracking for milk, beans, and baked goods",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "quick modifier-heavy order entry" },
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "bar and pastry station routing" },
      { module: "Inventory & Recipes", href: "/features/inventory-management", note: "track perishable stock against recipes" },
    ],
    seo: {
      title: "Cafe, Coffee Shop & Bakery POS System | Vyfoo Restaurant OS",
      description: "Cafe POS system for coffee shops and bakeries: fast modifier-heavy ordering, separate bar and pastry screens, perishable stock tracking, and QR ordering.",
      h1: "Cafe, coffee shop and bakery POS system built for the morning rush.",
    },
    sections: [
      {
        heading: "A cafe POS system for the morning rush",
        paragraphs: [
          "A cafe POS system has to do three things at once: take modifier-heavy drink orders quickly, tell the bar and the pastry counter what to make without a verbal relay, and keep stock honest while milk, beans, and baked goods turn over every day. Vyfoo's POS, kitchen display, and recipe-based inventory all work from the same order, so the morning rush runs in one system instead of three.",
        ],
        bullets: [
          "Fast order entry with drink modifiers captured at the counter",
          "Bar and pastry screens that each show only the items they prepare",
          "A <a href='/features/order-status-display'>pickup screen</a> that tells takeaway customers when their order is ready",
          "Table-linked <a href='/features/qr-ordering'>QR ordering</a> for guests who sit down",
        ],
      },
      {
        heading: "Coffee shop management software that tracks what is really in stock",
        paragraphs: [
          "Milk, beans, syrups, and pastries are perishable, so a coffee shop loses money quietly when stock is guesswork. Vyfoo deducts each recipe's ingredients as drinks and pastries sell, lets you log waste as it happens, and compares theoretical usage with your counts so overuse and spoilage become visible. See <a href='/features/inventory-management'>Inventory & Recipes</a> and how <a href='/restaurant-inventory-variance'>inventory variance</a> works.",
          "Reporting shows sales, order volume, and product performance, and a built-in <a href='/features/restaurant-crm'>restaurant CRM</a> keeps a record of your regulars.",
        ],
      },
      {
        heading: "Cafe and bakery POS system for pastry cases and baked goods",
        paragraphs: [
          "Bakeries add a second kind of stock: items made in batches and sold from a case until they run out. Recipe-based deduction, batch-level tracking, and waste logging show what sold, what spoiled, and what is left. One platform runs the coffee counter and the bakery case together, so an espresso and a croissant can sit on a single order and still reach the right screen.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does Vyfoo handle drink modifiers during the morning rush?",
        answer:
          "Modifiers are captured at order entry and shown on the bar's ticket, so customizations reach the right station without a verbal relay.",
      },
      {
        question: "Can I track perishable stock like pastries and milk?",
        answer:
          "Yes. Recipe-based inventory deducts ingredients on every sale, and waste logging shows what spoiled versus what sold.",
      },
      {
        question: "Can espresso and pastry orders go to different screens?",
        answer:
          "Yes. Station routing sends drinks to the bar screen and pastry items to the counter or kitchen screen from the same order.",
      },
      {
        question: "What should a cafe POS system include?",
        answer:
          "A cafe POS system should handle fast modifier-heavy orders, route drinks and pastries to the right screens, track perishable stock against recipes, support QR and takeaway ordering, and keep working when the internet drops. Vyfoo includes all of these in one plan, with a free trial that needs no credit card.",
      },
      {
        question: "Is Vyfoo a POS system for a cafe and bakery together?",
        answer:
          "Yes. One order can contain an espresso drink and a pastry, and each item reaches the bar or counter screen that prepares it. Recipe-based inventory and batch-level tracking cover both the drinks and the baked goods.",
      },
      {
        question: "Is Vyfoo coffee shop management software?",
        answer:
          "Vyfoo covers the day-to-day management of a coffee shop: POS, kitchen and bar screens, QR ordering, recipe-based inventory, a restaurant CRM, and reporting. Coffee shop groups can add HQ menu publishing and cross-store analytics with Growth or Enterprise.",
      },
      {
        question: "Is Vyfoo coffee service operator software?",
        answer:
          "Vyfoo is built for cafes, coffee shops, and bakeries that serve customers at a counter, table, or pickup point. It is not route-delivery or vending-route software. If you run a coffee service alongside a cafe counter or several outlets, Vyfoo covers the counter and outlet side of the business.",
      },
    ],
  },
  {
    slug: "fine-dining",
    name: "Fine Dining",
    category: "specialized",
    buyer: "Fine-dining owners and floor managers running a table-service room",
    headline: "Pace the room, not just the ticket.",
    problem:
      "Fine dining runs on pacing and precision: course timing, accurate allergy and modifier notes, and controlled discounting. A QSR-oriented POS was not built for any of it.",
    focusAreas: [
      "Table floor mapping across a full-service room",
      "Course hold-and-fire pacing",
      "Seat-level and item-level bill splitting",
      "Allergy and modifier notes on every kitchen ticket",
      "Manager-controlled discounts and voids with a full audit trail",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "table and seat-level billing" },
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "course-paced kitchen tickets" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "void and discount reporting" },
    ],
    faqs: [
      {
        question: "Does Vyfoo support course pacing?",
        answer:
          "Yes. Courses can be held and fired from the POS so the kitchen paces the table instead of cooking everything at once.",
      },
      {
        question: "Can I split a bill by seat or by item?",
        answer: "Yes. Split checks by seat or by item, with discounts applied per item.",
      },
      {
        question: "How are voids and discounts controlled?",
        answer:
          "Voids and discounts require the right role or a manager PIN, and each one is logged with who approved it.",
      },
    ],
  },
  {
    slug: "cloud-kitchen",
    name: "Cloud Kitchens",
    category: "specialized",
    buyer: "Delivery-only and cloud kitchen operators running one or more brands",
    headline: "Run delivery-first production with full visibility into the kitchen queue.",
    problem:
      "Cloud kitchens are production-first: no dining room, often several brands sharing one line, and delivery platforms whose orders must reconcile against internal stock and reporting.",
    focusAreas: [
      "Delivery-oriented production queues",
      "One kitchen queue across concurrent orders",
      "Recipe and packaging stock visibility shared across brands",
      "Multi-brand and multi-outlet structure",
    ],
    mappedCapabilities: [
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "one shared production queue" },
      { module: "Inventory & Recipes", href: "/features/inventory-management", note: "ingredient and packaging deduction" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "brand-wise performance" },
    ],
    integrationNote:
      "Delivery-aggregator and delivery-platform connections are scoped per deployment with our integration team.",
    faqs: [
      {
        question: "Can multiple brands share one kitchen queue?",
        answer:
          "Yes. Orders from every brand land on the same KDS, labeled by brand, so one line cooks for all of them.",
      },
      {
        question: "Does Vyfoo connect to delivery aggregators?",
        answer:
          "Aggregator connections are scoped per deployment with our integration team. Once connected, orders from any channel run through the same KDS and reporting.",
      },
      {
        question: "How does recipe BOM tracking help a cloud kitchen?",
        answer:
          "Each dish deducts its ingredients and packaging on sale, giving brand-by-brand stock and margin visibility.",
      },
    ],
  },
  {
    slug: "multi-outlet",
    name: "Multi-Outlet Restaurant Chains",
    category: "enterprise",
    buyer: "Operations directors and COOs running several company-owned outlets",
    headline: "Run every outlet with a clearer operating model.",
    problem:
      "Past a handful of locations, consistency and visibility become the bottleneck: menus drift, reporting lags, and headquarters ends up reconciling spreadsheets from each outlet instead of seeing the business in one place.",
    focusAreas: [
      "Headquarters visibility across every outlet",
      "Outlet-to-outlet comparison reporting",
      "Consistent menus and pricing published from HQ",
      "Regional tax and currency configuration per outlet",
    ],
    mappedCapabilities: [
      { module: "Multi-Outlet Management", href: "/features/multi-outlet-management", note: "centralized configuration and visibility" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "cross-outlet comparison" },
      { module: "Hybrid & Offline POS", href: "/features/hybrid-offline-pos", note: "outlets keep trading through outages" },
    ],
    seo: {
      title: "Multi-Location Restaurant Management Software & Chain POS | Vyfoo",
      description: "Operations software for multi-location restaurants: central menu publishing, cross-store analytics, role hierarchies, and a chain POS that works offline.",
      h1: "Multi-location restaurant management software and chain POS.",
    },
    sections: [
      {
        heading: "Operations software for multi-location restaurants",
        paragraphs: [
          "Past a handful of locations, operations software has to do more than ring up sales. It has to keep menus and pricing consistent, show headquarters how each outlet is performing, and keep every outlet trading when its connection is not. Vyfoo runs every location on the same platform, so reporting rolls up from the same transactions that run each floor.",
        ],
        bullets: [
          "HQ menu publishing across outlets",
          "Cross-store analytics with outlet-by-outlet comparison",
          "Role hierarchies for head office and outlet managers",
          "Regional tax and currency configuration per outlet",
        ],
      },
      {
        heading: "Enterprise POS software for multi-location restaurant chains",
        paragraphs: [
          "Enterprise POS software for multi-location restaurant chains needs to scale from a pilot outlet to the whole estate without a rebuild. Vyfoo's Growth plan is built for 2 to 10 outlets and Enterprise for 10 to 200+ outlets. Enterprise adds tailored rollout playbooks, dedicated onboarding engineering, custom role hierarchies, and priority SLAs, and each outlet keeps trading over its local network if the internet drops.",
          "See <a href='/features/multi-outlet-management'>Multi-Outlet Management</a> and the <a href='/pricing'>pricing</a> for each plan.",
        ],
      },
      {
        heading: "Chain restaurant solutions: one standard across every outlet",
        paragraphs: [
          "Chain restaurant solutions work when the standard is set once and applied everywhere. Publish menus and pricing centrally, compare outlets on sales, order volume, and product mix, and separate central and local control with role hierarchies. Company-owned groups and franchise networks use the same building blocks: see <a href='/solutions/franchise-restaurant-management'>franchise operations</a> and <a href='/multi-outlet-reporting'>multi-outlet reporting</a>.",
        ],
      },
    ],
    faqs: [
      {
        question: "How does headquarters see every outlet?",
        answer:
          "Cross-store analytics compare sales, order volume, and product mix by outlet from one HQ dashboard.",
      },
      {
        question: "Can I publish one menu to all outlets?",
        answer:
          "Yes. HQ publishes menus centrally and outlets receive them, keeping items and pricing consistent.",
      },
      {
        question: "What does a rollout look like for a chain?",
        answer:
          "A pilot outlet first, then a staged rollout: discovery, menu preparation, hardware validation, training, and rollout. Enterprise adds tailored rollout playbooks.",
      },
      {
        question: "What is multi-location restaurant management software?",
        answer:
          "It is software that runs several restaurant outlets from one platform: central menu and pricing control, a shared view of sales and performance, and role-based access that separates head office from outlet managers. Vyfoo provides this with HQ menu publishing, cross-store analytics, and custom role hierarchies.",
      },
      {
        question: "What should enterprise POS software for multi-location restaurant chains include?",
        answer:
          "Look for central menu publishing, cross-store analytics, role hierarchies, offline continuity at every outlet, regional tax configuration, and a rollout plan that scales from a pilot outlet to the whole estate. Vyfoo covers 2 to 10 outlets with Growth and 10 to 200+ outlets with Enterprise.",
      },
      {
        question: "How many outlets can Vyfoo support?",
        answer:
          "Growth is built for 2 to 10 outlets and Enterprise for 10 to 200+ outlets, all on the same platform.",
      },
    ],
  },
  {
    slug: "food-truck",
    name: "Food Trucks",
    category: "specialized",
    buyer: "Food truck and cart operators needing portable, low-friction tools",
    headline: "A counter system that fits in a truck, not a back office.",
    problem:
      "Food trucks run on small screens, short menus, fast checkout, and signal that comes and goes. That is closer to a mobile pop-up than a full-service restaurant.",
    focusAreas: [
      "Small-screen, short-menu workflows",
      "Fast checkout at the window",
      "Portable hardware: a phone or tablet plus a thermal printer",
      "Orders that keep flowing when the signal drops",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "fast checkout on compact hardware" },
      { module: "Hybrid & Offline POS", href: "/features/hybrid-offline-pos", note: "keep taking orders through connectivity gaps" },
    ],
    faqs: [
      {
        question: "Does Vyfoo work on a phone or small tablet?",
        answer:
          "Yes. Staff mobile POS runs on phones and tablets, which suits short menus and quick checkout.",
      },
      {
        question: "What if the signal drops at an event?",
        answer:
          "Orders keep flowing over the local network and sync to the cloud when you are back online.",
      },
      {
        question: "Do I need special hardware?",
        answer:
          "No. Use the phone or tablet you already own, plus a portable thermal printer if you want paper tickets.",
      },
    ],
  },
  {
    slug: "bars-and-breweries",
    name: "Bars & Breweries",
    category: "specialized",
    buyer: "Bar and brewery managers running tabs and high SKU-turnover inventory",
    headline: "Keep tabs, modifiers, and pour-level inventory under control.",
    problem:
      "Bars run on open tabs, frequent promotions, and a high-SKU beverage inventory where small unlogged pours add up. That is a different pressure from a food-only counter.",
    focusAreas: [
      "Open tabs and checks that stay open until close-out",
      "Drink modifiers and promotions",
      "Pour-level, SKU-by-SKU beverage inventory",
      "Logged comps and discounts behind manager PINs",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "tab and modifier handling" },
      { module: "Inventory & Recipes", href: "/features/inventory-management", note: "pour-level beverage tracking" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "comp and discount reporting" },
    ],
    faqs: [
      {
        question: "Can I run open tabs?",
        answer:
          "Yes. Tabs stay open on the table or customer until close-out, with split payments at the end.",
      },
      {
        question: "How do I track pour-level inventory?",
        answer:
          "Recipe-based inventory deducts the pour size for each drink sold, so SKU-level stock and variance are visible.",
      },
      {
        question: "How do I control comps and discounts?",
        answer:
          "Comps, promotions, and discounts follow role permissions and manager PINs, and every one is logged.",
      },
    ],
  },
  {
    slug: "hotel-fb",
    name: "Hotel F&B",
    category: "enterprise",
    buyer: "Hotel F&B managers running restaurant and bar outlets within a property",
    headline: "Run the restaurant and bar side of the property on one connected system.",
    problem:
      "Hotel F&B outlets need restaurant-grade POS and kitchen workflows, and their settlement data has to reach the finance and property systems the hotel already runs.",
    focusAreas: [
      "Dining-room and bar POS",
      "Kitchen operations on the same system",
      "Room-service orders entered like any other order",
      "Sales and settlement data exported for finance reconciliation",
    ],
    mappedCapabilities: [
      { module: "Restaurant POS", href: "/features/restaurant-pos", note: "dining-room and bar order entry" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "exportable settlement and sales data" },
      { module: "Multi-Outlet Management", href: "/features/multi-outlet-management", note: "every outlet in the property" },
    ],
    integrationNote:
      "Sales and settlement data export to your finance system today. PMS folio posting is scoped per property with our team.",
    faqs: [
      {
        question: "Can Vyfoo run several outlets in one property?",
        answer:
          "Yes. Each restaurant, bar, and café is an outlet on the same platform with consolidated reporting.",
      },
      {
        question: "Does Vyfoo post to the hotel PMS?",
        answer:
          "Sales and settlement data export to your finance system today. PMS folio posting is scoped per property with our team.",
      },
      {
        question: "Can Vyfoo handle room-service orders?",
        answer:
          "Yes. Enter room-service orders at the POS and route them to the right kitchen station like any other order.",
      },
    ],
  },
  {
    slug: "central-kitchen",
    name: "Central Kitchen & Commissary",
    category: "enterprise",
    buyer: "Commissary and central-production managers supplying multiple outlets",
    headline: "Give central production the same visibility as the outlets it supplies.",
    problem:
      "A central kitchen's output drives every outlet downstream of it, yet production queues, ingredient visibility, and multi-location stock reporting are often managed apart from outlet-level POS.",
    focusAreas: [
      "Production workflows and preparation queues",
      "Recipe and ingredient visibility behind every batch",
      "Multi-location stock and reporting tied to central production",
      "Clear separation of central production and outlet operations",
    ],
    mappedCapabilities: [
      { module: "Inventory & Recipes", href: "/features/inventory-management", note: "recipe and ingredient visibility" },
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "preparation queues" },
      { module: "Multi-Outlet Management", href: "/features/multi-outlet-management", note: "central-to-outlet reporting structure" },
    ],
    integrationNote:
      "ERP and production-planning connections are scoped per deployment; CSV and Excel exports are available today.",
    faqs: [
      {
        question: "Can Vyfoo manage central production?",
        answer:
          "Yes. Production queues and preparation screens run on the KDS, with recipe and ingredient visibility behind each batch.",
      },
      {
        question: "How do I see central and outlet stock together?",
        answer:
          "Multi-outlet reporting shows stock and usage per location, so central production and outlet consumption sit in one view.",
      },
      {
        question: "Does Vyfoo connect to ERP or production-planning tools?",
        answer:
          "Those connections are scoped per deployment with our integration team. CSV and Excel exports are available today.",
      },
    ],
  },
  {
    slug: "franchise-restaurant-management",
    metaDescription: "Franchise restaurant management with central menu and pricing control, custom role hierarchies, and franchise-wide reporting across every location.",
    name: "Franchise Operations",
    category: "enterprise",
    buyer: "Franchisors and franchise operations teams managing brand consistency across operators",
    headline: "Keep every franchise location consistent without micromanaging every one of them.",
    problem:
      "Franchise systems need brand-level consistency in menu, pricing, and process while giving each location room to operate, and they need outlet-level visibility without a manual rollup.",
    focusAreas: [
      "Brand consistency across outlets",
      "Outlet-level visibility for the franchisor",
      "Custom role hierarchies separating central and local control",
      "Standardized operating processes",
    ],
    mappedCapabilities: [
      { module: "Multi-Outlet Management", href: "/features/multi-outlet-management", note: "centralized governance with outlet-level visibility" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "franchise-wide performance" },
    ],
    faqs: [
      {
        question: "How do franchisors keep menus consistent?",
        answer:
          "HQ publishes menus and pricing centrally, so every franchise location runs the same standard.",
      },
      {
        question: "Can franchisees have their own access?",
        answer:
          "Yes. Custom role hierarchies separate central control from local outlet control.",
      },
      {
        question: "How does the franchisor see performance?",
        answer:
          "Cross-store analytics show every location's sales and product mix in one view.",
      },
    ],
  },
  {
    slug: "multi-brand-cloud-kitchen",
    metaDescription: "Multi-brand cloud kitchen software: one shared KDS queue labeled by brand, shared stock draw-down, and brand-level reporting for virtual kitchens.",
    name: "Multi-Brand Cloud Kitchens",
    category: "enterprise",
    buyer: "Operators running several delivery-only brands out of shared kitchen space",
    headline: "Run several brands out of one kitchen and always know which order belongs to which.",
    problem:
      "Multi-brand cloud kitchens share production space and staff across several concurrent menus, which makes kitchen execution, ingredient draw-down, and outlet-level reporting harder to keep straight than in a single-brand kitchen.",
    focusAreas: [
      "Shared production environments across brands",
      "Multiple menus running concurrently",
      "Kitchen execution clarity by brand and order",
      "Brand-level reporting and ingredient draw-down",
    ],
    mappedCapabilities: [
      { module: "Kitchen Display System", href: "/features/kitchen-display-system", note: "execution clarity across brand menus" },
      { module: "Restaurant Reporting", href: "/features/restaurant-reporting", note: "brand-level performance" },
      { module: "Inventory & Recipes", href: "/features/inventory-management", note: "shared ingredient draw-down" },
    ],
    integrationNote: "Aggregator brand routing is scoped per delivery platform with our integration team.",
    faqs: [
      {
        question: "How do multiple brands share production?",
        answer:
          "Each brand keeps its own menu while every order lands in one shared KDS queue, labeled by brand.",
      },
      {
        question: "Can I see performance by brand?",
        answer:
          "Yes. Brand-wise reporting with recipe-level ingredient deduction shows how each brand performs.",
      },
      {
        question: "Does Vyfoo connect to delivery aggregators?",
        answer:
          "Aggregator brand routing is scoped per delivery platform with our integration team.",
      },
    ],
  },
];

export function getSolutionBySlug(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
