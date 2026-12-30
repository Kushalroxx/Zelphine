"use client";

import React from "react";
import { SanityDocument } from "next-sanity";
import { motion } from "framer-motion";
import Link from "next/link";
import { Activity, ArrowRight, Sparkles, Terminal } from "lucide-react";
import { caseStudyItems as showcaseItems } from "./caseStudiesData";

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
      <section className="container relative mx-auto overflow-hidden px-6 pt-24 md:pt-32">
        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4 flex items-center gap-3 md:mb-6">
                <span aria-hidden="true" className="h-px w-8 bg-primary" />
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  Projects &amp; Case Studies
                </p>
              </div>
              <h1 className="mb-4 text-[36px] font-black leading-[1.08] tracking-tighter text-foreground md:mb-6 md:text-6xl lg:text-7xl">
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
              transition={{ duration: 0.5, delay: 0.15 }}
              className="group relative col-span-2 overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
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
              transition={{ duration: 0.5, delay: 0.25 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <Terminal
                aria-hidden="true"
                className="mb-6 h-6 w-6 text-foreground opacity-75 transition-colors group-hover:text-primary"
              />
              <p className="mb-1 text-sm font-bold text-foreground">
                Modern Stack
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary"
            >
              <Sparkles
                aria-hidden="true"
                className="mb-6 h-6 w-6 text-foreground opacity-75 transition-colors group-hover:text-primary"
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
        <div className="space-y-24 md:space-y-32">
          {showcaseItems.map((item, index) => {
            const isReverse = index % 2 === 1;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col items-center gap-10 md:gap-14 lg:gap-16 ${
                  isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Visual / Mockup Container */}
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 group-hover:border-primary md:aspect-[16/9] lg:aspect-[4/3] lg:w-[60%]">
                  <div className="relative z-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                    {item.visual}
                  </div>
                </div>

                {/* Text Content Container */}
                <div className="flex w-full flex-col justify-center lg:w-[40%]">
                  <div className="mb-5 flex items-center gap-4 md:mb-6">
                    <span className="font-mono text-xs font-bold text-primary">
                      {item.id}
                    </span>
                    <div aria-hidden="true" className="h-px w-10 bg-border" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      {item.category}
                    </span>
                  </div>

                  <h2 className="mb-4 text-3xl font-black leading-[1.1] tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary md:text-4xl lg:text-5xl">
                    <Link
                      href={item.link}
                      className="outline-none after:absolute after:inset-0 after:z-20 after:content-[''] focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary"
                    >
                      {item.name}
                    </Link>
                  </h2>

                  <div className="mb-6">
                    <span
                      className={`inline-block rounded-md border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${item.badgeColor}`}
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
                          className="inline-flex items-center rounded-md border border-border/30 bg-muted px-3 py-1.5 text-[11px] font-bold tracking-wide text-foreground transition-colors group-hover:border-primary/40"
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
                    className="inline-flex w-fit items-center gap-2 border-b-2 border-transparent pb-1 font-mono text-xs font-bold uppercase tracking-widest text-foreground transition-colors group-hover:border-primary group-hover:text-primary"
                  >
                    Read Architecture
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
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
