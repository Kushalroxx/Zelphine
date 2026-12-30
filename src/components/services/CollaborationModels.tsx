"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COLLABORATION_MODELS } from "./servicesData";

const EASE = [0.22, 1, 0.36, 1] as const;

const STARTING_BUDGETS = [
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

export function CollaborationModels() {
  return (
    <section
      className="border-b border-border bg-card"
      id="engagement-models"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            02 · How we work together
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Choose an engagement that fits your needs
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Whether you need a new product, improvements to an
            existing system, or ongoing technical support, we
            agree on the scope, priorities and working
            arrangement before development begins.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {COLLABORATION_MODELS.map((model, index) => (
            <motion.article
              className="flex h-full flex-col rounded-2xl border border-border border-t-4 border-t-primary bg-background p-6 sm:p-7"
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
              <p className="font-mono text-xs font-bold text-primary">
                {model.number}
              </p>

              <h3 className="mt-4 text-xl font-bold tracking-tight">
                {model.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {model.description}
              </p>

              <Link
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-foreground underline underline-offset-4 hover:text-primary"
                href="/contactus"
              >
                {model.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Starting investment indicators */}
        <div className="mt-16 rounded-2xl border border-border bg-background p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Project investment
            </p>

            <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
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
            {STARTING_BUDGETS.map((item) => (
              <div
                className="rounded-xl border border-border bg-card p-4"
                key={item.name}
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                  {item.name}
                </p>

                <p className="mt-3 text-lg font-black tracking-tight text-foreground">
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
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline"
            href="/contactus"
          >
            Request a project estimate
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
