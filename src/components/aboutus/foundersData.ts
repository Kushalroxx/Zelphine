export interface Founder {
  id: string;
  name: string;
  founderRole: string;
  devRole: string;
  credentials: string;
  image: string;
  verticalBias: number;
  linkedin: string;
  bio: string;
  focus: string[];
  projects: string[];
}

export const founders: Founder[] = [
  {
    id: "saswata-pal",
    name: "Saswata Pal",
    founderRole: "Co-Founder",
    devRole: "AI/ML Engineer",
    credentials: "Google Cloud GenAI Top 10 · 5× Hackathon Winner · Ex-GenAI Intern @ IIT Jammu",
    image: "/assets/founders/saswata-pal.jpg",
    verticalBias: 0.2,
    linkedin: "https://www.linkedin.com/in/saswata-pal7/",
    bio: "AI/ML Engineer and ex-GenAI Intern at IIT Jammu. Focused on building practical generative AI and machine learning systems at Zelphine.",
    focus: ["AI/ML", "GenAI", "LLMs"],
    projects: ["CareerSathi", "HireWise", "Aegis AI"],
  },
  {
    id: "benu-gopal-kanjilal",
    name: "Benu Gopal Kanjilal",
    founderRole: "Co-Founder",
    devRole: "AI/ML & Data Pipeline Developer",
    credentials: "B.Tech CSE (AI & ML) '27 · Google GenAI Top 10 · Neopreneur '26 (2nd)",
    image: "/assets/founders/benu-gopal-kanjilal.jpg",
    verticalBias: 0.22,
    linkedin: "https://www.linkedin.com/in/benug25/",
    bio: "Final-year B.Tech CSE (AI & ML) student specializing in Python, deep learning, data preprocessing, and scalable end-to-end AI pipelines, with experience in C and frontend development.",
    focus: ["Python", "Deep Learning", "AI Pipelines"],
    projects: ["CareerSathi", "HireWise", "Aegis AI", "Lumina"],
  },
  {
    id: "kushal-mondal",
    name: "Kushal Mondal",
    founderRole: "Co-Founder",
    devRole: "Full-Stack & AI Application Engineer",
    credentials: "B.Tech CSE '27 (9.07 CGPA) · 3× Hackathon Winner · Google GenAI Top 10",
    image: "/assets/founders/kushal-mondal.jpg",
    verticalBias: 0.2,
    linkedin: "https://www.linkedin.com/in/kushal-mondal-25a99b218/",
    bio: "Builds production web apps, RAG pipelines, and human-in-the-loop AI products using Next.js, TypeScript, Node.js, and PostgreSQL — focusing on streaming validation and low-latency retrieval.",
    focus: ["Next.js & TS", "RAG Pipelines", "PostgreSQL"],
    projects: ["CareerSathi", "HireWise", "Aegis AI", "Lumina", "Class Companion"],
  },
];
