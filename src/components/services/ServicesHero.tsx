"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-card mt-10">
      <div className="relative mx-auto flex min-h-[80vh] max-w-6xl items-center justify-center px-5 py-20 sm:px-8 md:py-24">
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="w-full text-center"
        >
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary sm:text-xs">
            Zelphine · Services
          </p>

          <h1 className="mx-auto mt-5 max-w-4xl text-4xl font-black leading-[1.06] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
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
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="/contactus"
            >
              Discuss your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href="#service-catalogue"
            >
              Explore services
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-5 border-t border-border/20 pt-6 text-left sm:grid-cols-3 sm:gap-8">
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
  );
}
