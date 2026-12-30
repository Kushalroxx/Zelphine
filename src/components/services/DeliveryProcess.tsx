"use client";

import { motion } from "framer-motion";
import { DELIVERY_STEPS } from "./servicesData";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DeliveryProcess() {
  return (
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

            <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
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
  );
}
