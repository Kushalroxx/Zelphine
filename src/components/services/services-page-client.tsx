"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

import {
  CASE_STUDIES,
  COLLABORATION_MODELS,
  DELIVERY_STEPS,
  FAQS,
  FILTERS,
  ServiceCategory,
  SERVICES,
} from "./servicesData";

const EASE = [0.22, 1, 0.36, 1] as const;

function getGridClass(count: number) {
  if (count <= 1) return "grid-cols-1";
  if (count === 2 || count === 4) {
    return "grid-cols-1 md:grid-cols-2";
  }
  if (count % 3 === 0) {
    return "grid-cols-1 md:grid-cols-2 xl:grid-cols-3";
  }
  return "grid-cols-1 md:grid-cols-2 xl:grid-cols-6";
}

function getCardSpanClass(index: number, count: number) {
  const isLast = index === count - 1;
  const classes: string[] = [];

  if (count > 1 && count % 2 === 1 && isLast) {
    classes.push("md:col-span-2");
  }

  if (count > 2 && count !== 4) {
    if (count % 3 === 0) {
      if (count %  2 === 1 && isLast) {
        classes.push("xl:col-span-1");
      }
    } else if (count % 3 === 2) {
      classes.push(
        index >= count - 2 ? "xl:col-span-3" : "xl:col-span-2"
      );
    } else {
      classes.push(
        index >= count - 4 ? "xl:col-span-3" : "xl:col-span-2"
      );
    }
  }

  return classes.join(" ");
}

const deliveryStandards = [
  "Responsive, mobile-first implementation",
  "Secure authentication and data handling",
  "Deployment and release handover",
  "Technical documentation and setup guidance",
  "Source-code and account ownership terms",
  "Defined post-launch support and warranty",
];

export function ServicesPageClient() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("web");

  const visibleServices = useMemo(
    () =>
      SERVICES.filter(
        (service) => service.category === activeCategory
      ),
    [activeCategory]
  );

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background text-foreground">

        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border bg-card mt-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_50%,transparent_100%)]" />

          <div className="relative mx-auto flex min-h-[85vh] max-w-6xl items-center justify-center px-5 py-20 sm:px-8 md:py-24">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="w-full text-center"
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs">
                Zelphine · Services
              </p>

              <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Software, Websites &amp; AI
                <span className="text-primary"> Built Around Your Needs.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                We build custom websites, software platforms and
                AI-powered applications. Whether you are starting
                something new or improving an existing product, we
                define the scope, choose the right approach and work
                towards a practical outcome.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href="/contactus"
                >
                  Discuss your project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  href="#service-catalogue"
                >
                  Explore services
                </Link>
              </div>

              <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-5 border-t border-border pt-6 text-left sm:grid-cols-3 sm:gap-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                    Start something new
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    Websites, SaaS &amp; AI products
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                    Improve what exists
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    Features, upgrades &amp; integrations
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                    Keep moving
                  </p>
                  <p className="mt-2 text-sm font-semibold text-foreground">
                    Ongoing engineering support
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Service catalogue */}
        <section
          className="border-b border-border bg-background"
          id="service-catalogue"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-col gap-6 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  01 · What we do
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Engineering services for every stage of your product
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Explore the services, typical deliverables and
                  capabilities involved. Each engagement is scoped
                  around your goals, technical requirements and
                  existing systems.
                </p>
              </div>

              <div
                aria-label="Filter services by category"
                className="flex flex-wrap gap-2"
                role="group"
              >
                {FILTERS.map((filter) => {
                  const isActive = activeCategory === filter.key;
                  const count = SERVICES.filter(
                    (service) => service.category === filter.key
                  ).length;

                  if (count === 0) return null;

                  return (
                    <button
                      aria-pressed={isActive}
                      className={`rounded-full border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-muted-foreground hover:text-foreground"
                      }`}
                      key={filter.key}
                      onClick={() => setActiveCategory(filter.key)}
                      type="button"
                    >
                      {filter.label} ({String(count).padStart(2, "0")})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-border/60 bg-card/20 shadow-sm backdrop-blur-md md:rounded-[2rem]">
              <div
                className={`-mb-px -mr-px grid ${getGridClass(
                  visibleServices.length
                )}`}
              >
                {visibleServices.map((service, index) => (
                  <motion.article
                    animate={{ opacity: 1, y: 0 }}
                    className={`group relative flex flex-col border-b border-r border-border/50 p-6 transition-colors duration-500 hover:bg-card/60 sm:p-8 md:p-10 ${getCardSpanClass(
                      index,
                      visibleServices.length
                    )}`}
                    id={service.id}
                    initial={{ opacity: 0, y: 12 }}
                    key={service.id}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(index * 0.025, 0.18),
                      ease: EASE,
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="relative z-10 flex flex-1 flex-col gap-4 md:gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/50 bg-background/50 font-mono text-xs font-semibold text-primary shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:border-primary/30 group-hover:bg-primary/10 md:h-12 md:w-12 md:rounded-2xl">
                          {service.code}
                        </div>

                        <p className="max-w-[60%] text-right font-mono text-[11px] leading-relaxed text-muted-foreground">
                          {service.timeline}
                        </p>
                      </div>

                      <div>
                        <h3 className="mb-3 text-lg font-bold tracking-tight text-foreground md:text-xl">
                          {service.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-auto flex flex-col gap-4 border-t border-border/40 pt-6">
                        <div>
                          <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Typical scope
                          </p>

                          <ul className="flex flex-col gap-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                className="flex items-start gap-2.5"
                                key={item}
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                                <span className="text-sm font-medium leading-relaxed text-foreground/80 transition-colors group-hover:text-foreground">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2 border-t border-border/40 pt-4">
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            <span className="font-semibold text-foreground">
                              Best for:
                            </span>{" "}
                            {service.bestFor}
                          </p>

                          {service.stack ? (
                            <p className="font-mono text-[10px] leading-relaxed text-muted-foreground">
                              {service.stack}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                          <Link
                            className="text-xs font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            href={`/contactus?service=${encodeURIComponent(
                              service.title
                            )}`}
                          >
                            Discuss this service →
                          </Link>

                          <Link
                            className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            href="/case-studies"
                          >
                            Explore our work
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Collaboration models */}
        <section
          className="border-b border-border bg-card"
          id="engagement-models"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                02 · How we work together
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Choose an engagement that fits your needs
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Whether you need a new product, improvements to an
                existing system, or ongoing technical support, we
                agree on the scope, priorities and working
                arrangement before development begins.
              </p>
            </div>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {COLLABORATION_MODELS.map((model, index) => (
                <motion.article
                  className="flex h-full flex-col border-t-2 border-primary bg-muted/30 p-6 sm:p-7"
                  initial={{ opacity: 0, y: 12 }}
                  key={model.number}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: EASE,
                  }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <p className="font-mono text-xs font-semibold text-primary">
                    {model.number}
                  </p>

                  <h3 className="mt-4 text-xl font-bold tracking-tight">
                    {model.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {model.description}
                  </p>

                  <Link
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    href="/contactus"
                  >
                    {model.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              ))}
            </div>

            {/* Starting investment indicators */}
            <div className="mt-16 border border-border bg-background p-6 sm:p-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Project investment
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  Know the starting point before you begin.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  These indicative budgets provide an initial idea of
                  project investment. They are not fixed packages;
                  the final estimate depends on the features,
                  complexity and delivery requirements.
                </p>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {[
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
                ].map((item) => (
                  <div
                    className="border border-border bg-card p-4"
                    key={item.name}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {item.name}
                    </p>

                    <p className="mt-3 text-lg font-bold tracking-tight text-foreground">
                      {item.price}
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {item.timeline}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Final estimates are based on functional requirements,
                integrations, data complexity and delivery expectations.
                Third-party subscriptions, hosting and infrastructure
                costs may be additional.
              </p>

              <Link
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                href="/contactus"
              >
                Request a project estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Delivery process */}
        <section
          className="bg-foreground text-background"
          id="delivery-process"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  03 · Delivery
                </p>

                <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Clear scope before code. Visible progress through delivery.
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-background/70">
                Project milestones, review points, dependencies and
                handover expectations are discussed before development
                starts. You know what is being built and how progress
                will be reviewed.
              </p>
            </div>

            <ol className="mt-12 grid gap-8 border-t border-background/20 pt-7 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_STEPS.map((step, index) => (
                <motion.li
                  initial={{ opacity: 0, y: 12 }}
                  key={step.number}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.06,
                    ease: EASE,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <p className="font-mono text-xs font-bold text-primary">
                    STEP {step.number}
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-background/70">
                    {step.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* Selected work */}
        <section
          className="border-b border-border bg-card"
          id="case-studies"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-7">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  04 · Selected work
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                  Projects and engineering work
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  A closer look at selected projects, the problems
                  they address and the technical work involved.
                </p>
              </div>

              <Link
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                href="/case-studies"
              >
                Explore all case studies
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-border">
              {CASE_STUDIES.map((study) => (
                <article
                  className="grid gap-3 py-7 md:grid-cols-[3.5rem_14rem_minmax(0,1fr)_13rem] md:items-start md:gap-6"
                  key={study.number}
                >
                  <span className="font-mono text-xs font-semibold text-primary">
                    {study.number}
                  </span>

                  <div>
                    <h3 className="text-lg font-bold">
                      {study.title}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {study.type}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {study.description}
                  </p>

                  <p className="text-xs font-semibold text-foreground md:text-right">
                    {study.metric}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              Project descriptions, metrics and contributions should
              reflect verifiable outcomes and accurately represent
              the work involved.
            </p>
          </div>
        </section>

        {/* Delivery standards */}
        <section
          className="border-b border-border bg-background"
          id="delivery-standards"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                05 · Project handover
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                The details that matter beyond development.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                A project does not end when the code is written.
                Deployment, documentation, ownership and post-launch
                responsibilities should be clear too.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryStandards.map((item) => (
                <div
                  className="flex items-start gap-3 border border-border bg-card p-4"
                  key={item}
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                  <span className="text-sm font-medium leading-relaxed text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
              Exact deliverables, warranty coverage, acceptance criteria,
              exclusions and handover obligations are agreed in the
              project proposal or service agreement. Post-launch
              support is subject to the agreed scope.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-card" id="faq">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                06 · FAQs
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Questions before getting started
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Not sure which service fits your requirements?
                Tell us what you are trying to achieve and where
                you need technical help.
              </p>

              <a
                className="mt-5 inline-block text-sm font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                href="mailto:info@zelphine.com"
              >
                info@zelphine.com
              </a>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {FAQS.map((faq, index) => (
                <details
                  className="group py-5"
                  key={faq.question}
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-xl font-normal text-primary transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>

                  <p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="border-t-2 border-foreground bg-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                Start with the problem
              </p>

              <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                What are you looking to build or improve?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Share your goals, current setup and constraints.
                We will discuss the requirements, identify a
                suitable approach and outline the next steps.
              </p>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
                <Link
                  className="hover:text-foreground hover:underline"
                  href="/about"
                >
                  About Zelphine
                </Link>

                <Link
                  className="hover:text-foreground hover:underline"
                  href="/insights"
                >
                  Engineering insights
                </Link>

                <Link
                  className="hover:text-foreground hover:underline"
                  href="/case-studies"
                >
                  Case studies
                </Link>

                <Link
                  className="hover:text-foreground hover:underline"
                  href="/showcase"
                >
                  Website showcase
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href="/contactus"
              >
                Discuss your project
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                href="mailto:info@zelphine.com"
              >
                Email Zelphine
              </a>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}

export default ServicesPageClient;
