import { Blocks, Laptop, Repeat } from "lucide-react";

export const engagementModels = [
  {
    id: "improve",
    icon: Blocks,
    name: "Improve an Existing Product",
    description:
      "Have an existing website, application, or business platform that needs improvement? We help extend its capabilities, resolve technical issues, modernize existing code, and integrate new technologies without unnecessarily rebuilding what already works.",
    points: [
      "Add new features and application modules",
      "Integrate AI capabilities and automation",
      "Improve performance and resolve bugs",
      "Refactor and modernize existing codebases",
      "Connect APIs, payment systems, and services",
    ],
    buttonText: "Improve My Product",
    highlighted: false,
  },
  {
    id: "build",
    icon: Laptop,
    name: "Build a New Product",
    description:
      "Turn your idea into a working digital product. From business websites and e-commerce platforms to SaaS applications and AI-powered solutions, we help plan, develop, and launch software around your requirements.",
    points: [
      "Build business websites and landing pages",
      "Develop e-commerce stores and marketplaces",
      "Launch SaaS products and MVPs",
      "Create AI-powered applications",
      "Develop custom business platforms",
    ],
    buttonText: "Build My Product",
    highlighted: true,
  },
  {
    id: "partner",
    icon: Repeat,
    name: "Ongoing Engineering Support",
    description:
      "Need technical support beyond a single project? Work with us on an ongoing basis to develop new features, improve existing systems, maintain applications, and address evolving technical requirements.",
    points: [
      "Continuous feature development",
      "Codebase maintenance and improvements",
      "Technical consultation and guidance",
      "Performance and infrastructure improvements",
      "Long-term product development support",
    ],
    buttonText: "Discuss Ongoing Support",
    highlighted: false,
  },
];

export const typicalInvestments = [
  {
    name: "Engineering Sprint",
    price: "From ₹10,000",
    timeline: "3–7 days",
  },
  {
    name: "Business Website",
    price: "From ₹20,000",
    timeline: "1–2 weeks",
  },
  {
    name: "SaaS MVP",
    price: "From ₹60,000",
    timeline: "6–12 weeks",
  },
  {
    name: "AI Application",
    price: "From ₹80,000",
    timeline: "6–12 weeks",
  },
  {
    name: "Enterprise Software",
    price: "Custom quote",
    timeline: "Scope-dependent",
  },
];

export const engineeringCapabilities = [
  "Responsive Web Development",
  "UI/UX Implementation",
  "Authentication & Authorization",
  "API Development & Integration",
  "Database Architecture",
  "Cloud Deployment",
  "Performance Optimization",
  "Technical SEO",
  "Analytics Integration",
  "AI & LLM Integration",
  "Codebase Modernization",
  "Maintenance & Support",
];
