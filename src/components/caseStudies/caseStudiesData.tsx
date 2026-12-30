import React from "react";
// import LuminaMock from "../showcase/luminaMock";
import AegisAIMock from "../showcase/aegisAIMock";
import CareerSathiMock from "../showcase/careersathiMock";
import HireWiseMock from "../showcase/hireWiseMock";

export interface CaseStudyItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  badgeColor: string;
  description: string;
  highlights: string[];
  visual: React.ReactNode;
  link: string;
}

export const caseStudyItems: CaseStudyItem[] = [
  {
    id: "01",
    name: "CareerSathi AI",
    category: "AI-Powered Career Guidance Platform",
    badge: "Google GenAI Top 10",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    description:
      "An AI-powered career platform that generates personalized learning roadmaps, career plans, and skill recommendations based on each student's goals, interests, and academic profile.",
    highlights: [
      "AI Career Roadmaps",
      "Personalized Recommendations",
      "Secure Full-Stack Platform",
      "Scalable AI Workflows",
    ],
    visual: <CareerSathiMock />,
    link: "/case-studies/careersathi",
  },
  {
    id: "02",
    name: "HireWise Pipeline",
    category: "AI Candidate Discovery & Ranking",
    badge: "AI Ranking Engine",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    description:
      "An AI recruitment pipeline engineered to rank candidates across 100k+ resumes using semantic search, embeddings, skill taxonomy, and explainable scoring instead of traditional keyword matching.",
    highlights: [
      "100K+ Resume Processing",
      "Embedding-Based Ranking",
      "Semantic Skill Matching",
      "Explainable AI Scoring",
    ],
    visual: <HireWiseMock />,
    link: "/case-studies/hirewise",
  },
  {
    id: "03",
    name: "Aegis AI",
    category: "Responsible AI Governance Platform",
    badge: "AI Safety Platform",
    badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
    description:
      "A platform that audits AI datasets, detects bias, applies safety guardrails, and monitors AI interactions to help organizations build secure and trustworthy AI systems.",
    highlights: [
      "Dataset Auditing",
      "Bias Detection",
      "AI Safety Guardrails",
      "Compliance Monitoring",
    ],
    visual: <AegisAIMock />,
    link: "/case-studies/aegis-ai",
  },
  // {
  //   id: "04",
  //   name: "Lumina",
  //   category: "AI-Powered Learning Platform",
  //   badge: "Vertex AI Integration",
  //   badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
  //   description:
  //     "An AI-powered education platform that transforms traditional learning material into interactive visual experiences using Google Vertex AI, making complex concepts easier to understand.",
  //   highlights: [
  //     "Vertex AI Integration",
  //     "Interactive Learning",
  //     "Visual Content Generation",
  //     "Accessible Education",
  //   ],
  //   visual: <LuminaMock />,
  //   link: "/case-studies/lumina",
  // },
];
