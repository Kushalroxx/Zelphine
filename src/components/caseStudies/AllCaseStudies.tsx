"use client";

import React from "react";
import { SanityDocument } from "next-sanity";
import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, ArrowRight, Sparkles, Terminal } from "lucide-react";
// import LuminaMock from "../showcase/luminaMock";
import AegisAIMock from "../showcase/aegisAIMock";
import CareerSathiMock from "../showcase/careersathiMock";
import HireWiseMock from "../showcase/hireWiseMock";

const showcaseItems = [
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

export default function AllCaseStudies({
  posts,
  totalCount,
}: {
  posts?: SanityDocument[];
  totalCount: number;
  page: number;
}) {
  const hasPosts = Boolean(posts && posts.length > 0);

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Hero Section */}
      <section className="container relative mx-auto overflow-hidden px-6 pt-20 md:pt-28">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/4 top-0 -z-10 h-[300px] w-[500px] rounded-full bg-primary/10 blur-[120px]"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 flex items-center gap-3 md:mb-6">
                <span aria-hidden="true" className="h-px w-8 bg-primary" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  Projects &amp; Case Studies
                </p>
              </div>
              <h1 className="mb-4 text-[36px] font-black leading-[1.1] tracking-tighter text-foreground md:mb-6 md:text-6xl lg:text-7xl">
                Real Projects. Engineering Decisions. Practical{" "}
                <span className="text-primary">Solutions.</span>
              </h1>
              <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg lg:text-xl">
                Explore selected software and AI projects built by the people
                behind Zelphine. See the problems each project addresses, how
                its systems are designed, the technologies involved, and the
                engineering decisions behind the implementation.
              </p>
            </motion.div>
          </div>

          {/* Right Bento Grid */}
          <div className="hidden grid-cols-2 gap-4 lg:col-span-5 lg:grid">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative col-span-2 overflow-hidden rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-primary/50"
            >
              <div className="relative z-10">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
                  <Activity
                    aria-hidden="true"
                    className="h-5 w-5 text-primary"
                  />
                </div>
                <p className="mb-1 text-lg font-bold text-foreground">
                  Built Around Real Problems
                </p>
                <p className="text-sm text-muted-foreground">
                  Each project tackles a distinct challenge through practical
                  solutions, thoughtful engineering, and purposeful technology.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-primary/50"
            >
              <Terminal
                aria-hidden="true"
                className="mb-6 h-6 w-6 text-foreground opacity-70 transition-colors group-hover:text-primary"
              />
              <p className="mb-1 text-sm font-bold text-foreground">
                Modern Stack
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-emerald-500/50"
            >
              <Sparkles
                aria-hidden="true"
                className="mb-6 h-6 w-6 text-foreground opacity-70 transition-colors group-hover:text-emerald-500"
              />
              <p className="mb-1 text-sm font-bold text-foreground">
                AI Native
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Studies Asymmetric Grid */}
      <section
        aria-label="Selected case studies"
        className="container mx-auto mb-12 px-6 py-20"
      >
        <div className="space-y-24 md:space-y-32 lg:space-y-40">
          {showcaseItems.map((item, index) => {
            const isReverse = index % 2 === 1;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col items-center gap-10 md:gap-14 lg:gap-20 ${
                  isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Visual / Mockup Container */}
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-700 group-hover:border-primary/40 group-hover:shadow-[0_0_50px_-20px_hsl(var(--primary))] md:aspect-[16/9] md:rounded-[2.5rem] lg:aspect-[4/3] lg:w-[60%]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-background/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative z-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    {item.visual}
                  </div>
                </div>

                {/* Text Content Container */}
                <div className="flex w-full flex-col justify-center lg:w-[40%]">
                  <div className="mb-5 flex items-center gap-4 md:mb-6">
                    <span className="text-sm font-bold text-muted-foreground">
                      {item.id}
                    </span>
                    <div aria-hidden="true" className="h-px w-12 bg-border" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {item.category}
                    </span>
                  </div>

                  <h2 className="mb-4 text-3xl font-black leading-[1.1] tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary md:text-4xl lg:text-5xl">
                    <Link
                      href={item.link}
                      className="outline-none after:absolute after:inset-0 after:z-20 after:content-[''] focus-visible:after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-primary md:focus-visible:after:rounded-[2.5rem]"
                    >
                      {item.name}
                    </Link>
                  </h2>

                  <div className="mb-6">
                    <span
                      className={`inline-block rounded-md border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <p className="mb-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mb-10 flex max-w-md flex-wrap gap-2">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="inline-flex items-center rounded-md border border-border bg-muted/50 px-3 py-1.5 text-[11px] font-bold tracking-wide text-foreground transition-colors group-hover:border-primary/30"
                        >
                          <svg
                            aria-hidden="true"
                            className="mr-1.5 h-3 w-3 text-primary"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M5 13l4 4L19 7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                            />
                          </svg>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div
                    aria-hidden="true"
                    className="inline-flex w-fit items-center gap-2 border-b-2 border-transparent pb-1 text-xs font-bold uppercase tracking-widest text-foreground transition-colors group-hover:border-primary group-hover:text-primary"
                  >
                    Read Architecture
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Pagination (If applicable) */}
      {totalCount > 1 && hasPosts && (
        <div className="container mx-auto border-t border-border px-6 py-12">
          {/* <PaginationForBlog page={page} noOfPages={totalCount} basePath="/case-studies" /> */}
        </div>
      )}
    </main>
  );
}