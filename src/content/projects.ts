export type Tint = "rose" | "apricot" | "straw" | "mint" | "sky" | "iris";

export interface PrimaryProject {
  id: "edmento-resolve" | "easypack" | "edmento-bus";
  title: string;
  subtitle: string;
  highlights: string[];
  playStoreUrl: string;
  appStoreUrl: string;
  tint: Tint;
}

export interface SecondaryProject {
  id: string;
  title: string;
  context: string;
  summary: string;
}

export interface TrayApp {
  id: string;
  title: string;
  summary: string;
  status: string;
  tint: Tint;
  playStoreUrl?: string;
  appStoreUrl?: string;
}

export const PRIMARY_PROJECTS: PrimaryProject[] = [
  {
    id: "edmento-resolve",
    title: "Edmento Resolve",
    subtitle: "An AI-integrated school platform, shipped as 7+ white-label apps.",
    highlights: [
      "Real-time timetables, attendance and assessments",
      "Substitutions, online fees and meeting scheduling",
      "Google Meet and WebSocket chat",
      "Tenant-aware requests, validated on the server",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.edmento.edmento_international_school",
    appStoreUrl: "https://apps.apple.com/in/app/edmento-resolve-ai/id6757095492",
    tint: "mint",
  },
  {
    id: "easypack",
    title: "EasyPack",
    subtitle: "An ERP and production tracker for corrugated box makers.",
    highlights: [
      "Sales, procurement, inventory and accounts",
      "Feature-first Clean Architecture, BLoC and GoRouter",
      "Xafana, an AI assistant with voice and chat",
      "Design tokens enforced by automated tests",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.edmento.easypack",
    appStoreUrl: "https://apps.apple.com/in/app/easypack/id6844026968",
    tint: "apricot",
  },
  {
    id: "edmento-bus",
    title: "Edmento School Bus",
    subtitle: "Live GPS tracking for parents, drivers and school administrators.",
    highlights: [
      "Automated fee reminders",
      "Driver and student leave tracking",
      "Transport attendance and route management",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.edmento.edmento_school_bus_management",
    appStoreUrl: "https://apps.apple.com/in/app/edmento-school-bus-management/id6784218226",
    tint: "sky",
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    id: "frosty-business",
    title: "Frosty Business",
    context: "TL Technologies",
    summary:
      "Delivery-partner app for order acceptance, dispatch, live location and payouts. Released on Google Play.",
  },
  {
    id: "every-home",
    title: "Every Home",
    context: "TL Technologies",
    summary:
      "Core modules for a US home-services and hardware marketplace: booking and multi-role account switching.",
  },
  {
    id: "sales-lead-tracker",
    title: "Sales Lead & Call Recording Tracker",
    context: "Project, July 2026",
    summary:
      "Leads, contacts and call recordings, captured through native Android to rely less on paid APIs.",
  },
  {
    id: "frosty-foods",
    title: "Frosty Foods",
    context: "TL Technologies",
    summary: "Contributed to the consumer app for ordering food and groceries.",
  },
  {
    id: "edmento-mini-ai",
    title: "Edmento Mini Apps and Edmento AI",
    context: "Edmento Technologies",
    summary:
      "Built the mini apps. Contributed to Edmento AI, a learning platform still in development.",
  },
];

const [resolve, easypack, bus] = PRIMARY_PROJECTS;

export const TRAY_APPS: TrayApp[] = [
  { ...resolve, summary: "School management, with AI built in.", status: "On both stores" },
  { ...easypack, summary: "ERP for corrugated box makers.", status: "On both stores" },
  { ...bus, summary: "Live bus tracking for schools.", status: "On both stores" },
  {
    id: "frosty-business",
    title: "Frosty Business",
    summary: "Orders, dispatch and payouts for delivery partners.",
    status: "Released on Google Play",
    tint: "iris",
  },
  {
    id: "every-home",
    title: "Every Home",
    summary: "Home services and hardware, for the US market.",
    status: "Core modules",
    tint: "straw",
  },
  {
    id: "sales-lead-tracker",
    title: "Call Tracker",
    summary: "Sales leads and call recording on native Android.",
    status: "Built July 2026",
    tint: "rose",
  },
];
