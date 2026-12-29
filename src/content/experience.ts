export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "edmento",
    role: "Flutter Developer & Product Engineer",
    company: "Edmento Technologies",
    period: "June 2025 to present",
    highlights: [
      "Shipped Edmento Resolve, EasyPack and School Bus Management to both stores.",
      "I use AI coding tools from feature work to testing, and review what they write before release.",
    ],
  },
  {
    id: "tl-tech",
    role: "Flutter Developer",
    company: "TL Technologies",
    period: "October 2024 to June 2025",
    highlights: [
      "Developed the Frosty Foods delivery-partner app and core modules for Every Home; contributed to the Frosty Foods consumer app.",
    ],
  },
  {
    id: "cyra",
    role: "Flutter Developer Intern",
    company: "Cyra Learnings, Tirur",
    period: "March to September 2024",
    highlights: [
      "Built Flutter apps on Firebase, using MVVM with GetX, Riverpod and Provider.",
      "Designed screens in Figma and contributed to PHP backend features.",
    ],
  },
  {
    id: "bca",
    role: "Bachelor of Computer Applications",
    company: "Manipal University Jaipur, online",
    period: "January 2026 to 2029 (expected)",
    highlights: ["In progress."],
  },
];
