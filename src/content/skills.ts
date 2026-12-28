import type { Tint } from "./projects";

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  tint: Tint;
  /** Columns out of 12 on wide screens. */
  span: 3 | 4 | 5 | 6 | 7;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "architecture",
    category: "Architecture",
    items: [
      "Clean Architecture",
      "MVVM",
      "BLoC and Cubit",
      "Riverpod",
      "Provider",
      "GetX",
      "GoRouter",
      "GetIt and Injectable",
    ],
    tint: "mint",
    span: 6,
  },
  { id: "mobile", category: "Mobile", items: ["Flutter", "Android", "iOS", "Firebase"], tint: "sky", span: 3 },
  {
    id: "languages",
    category: "Languages",
    items: ["Dart", "JavaScript", "PHP", "HTML5", "CSS3"],
    tint: "straw",
    span: 3,
  },
  {
    id: "backend-apis",
    category: "Backend and APIs",
    items: ["REST", "Dio", "Retrofit", "Freezed", "WebSockets", "Firebase Cloud Messaging"],
    tint: "apricot",
    span: 4,
  },
  {
    id: "security",
    category: "Security",
    items: ["Multi-tenant isolation", "Runtime self-protection (RASP)", "Secure token storage"],
    tint: "rose",
    span: 5,
  },
  {
    id: "databases",
    category: "Databases",
    items: ["Firebase", "SQLite", "Hive", "Shared Preferences"],
    tint: "iris",
    span: 3,
  },
  {
    id: "maps-native",
    category: "Maps and native",
    items: ["Google Maps SDK", "Live location", "Native Android", "Home-screen widgets"],
    tint: "sky",
    span: 6,
  },
  {
    id: "documents",
    category: "Documents",
    items: ["PDF generation and printing", "QR and barcode scanning"],
    tint: "straw",
    span: 6,
  },
  {
    id: "ai",
    category: "AI-assisted development",
    items: ["Claude Code", "OpenAI Codex", "Google Antigravity"],
    tint: "mint",
    span: 5,
  },
  {
    id: "tools",
    category: "Tools and release",
    items: ["Git", "Shell scripting", "Figma", "PostHog", "Google Play Console", "App Store Connect"],
    tint: "iris",
    span: 7,
  },
];
