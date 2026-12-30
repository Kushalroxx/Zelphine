"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { FILTERS, ServiceCategory, SERVICES } from "./servicesData";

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
      if (count % 2 === 1 && isLast) {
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

export function ServiceCatalogue() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("web");

  const visibleServices = useMemo(
    () =>
      activeCategory === "all"
        ? SERVICES
        : SERVICES.filter(
            (service) => service.category === activeCategory
          ),
    [activeCategory]
  );

  return (
    <section
      className="border-b border-border bg-background"
      id="service-catalogue"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-6 border-b border-border/20 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              01 · What we do
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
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
              const count =
                filter.key === "all"
                  ? SERVICES.length
                  : SERVICES.filter(
                      (service) => service.category === filter.key
                    ).length;

              if (count === 0) return null;

              return (
                <button
                  aria-pressed={isActive}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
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

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
          <div
            className={`-mb-px -mr-px grid ${getGridClass(
              visibleServices.length
            )}`}
          >
            {visibleServices.map((service, index) => (
              <motion.article
                animate={{ opacity: 1, y: 0 }}
                className={`group relative flex flex-col border-b border-r border-border/25 p-6 transition-colors duration-300 hover:bg-muted/35 sm:p-8 md:p-10 ${getCardSpanClass(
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
                <div className="relative z-10 flex flex-1 flex-col gap-4 md:gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background font-mono text-xs font-bold text-primary transition-colors group-hover:border-primary md:h-11 md:w-11">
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

                  <div className="mt-auto flex flex-col gap-4 border-t border-border/15 pt-6">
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
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />

                            <span className="text-sm font-medium leading-relaxed text-foreground/85">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2 border-t border-border/15 pt-4">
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
                        className="text-xs font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
  );
}
