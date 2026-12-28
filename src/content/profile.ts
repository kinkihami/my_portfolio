export interface MetricItem {
  value: string;
  label: string;
}

export const PROFILE_DATA = {
  name: "Mohamed Hameesh",
  title: "Flutter Developer & Product Engineer",
  location: "Kerala, India",
  email: "hameeshkinki@gmail.com",
  phone: "+91 87141 01148",
  headline: "Mohamed Hameesh builds Flutter apps that ship",
  tagline: "Flutter developer and product engineer in Kerala, releasing on Android and iOS.",
  bio: "I build with Flutter and Dart, structure with Clean Architecture, BLoC and Riverpod, and connect through REST, WebSockets and Firebase. Most of my work is multi-tenant: school management and manufacturing ERP.",
  resumePdf: "/Mohamed-Hameesh-C-Resume.pdf",
  githubUrl: "https://github.com/kinkihami",
  linkedinUrl: "https://www.linkedin.com/in/mohamed-hameesh-740710329",
  siteUrl: "https://my-portfolio-eight-beta-13.vercel.app",
  // JSON POST endpoint for the contact form. While empty, the form opens the visitor's email app.
  formEndpoint: "",

  metrics: [
    { value: "2.5+", label: "years building Flutter apps, internship included" },
    { value: "7+", label: "white-label apps on Google Play and the App Store" },
    { value: "10+", label: "role-based dashboards in one school platform" },
  ] as MetricItem[],
};
