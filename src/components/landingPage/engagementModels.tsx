"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageSquare, ArrowRight } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";
import {
  engagementModels as models,
  typicalInvestments,
  engineeringCapabilities as capabilities,
} from "./engagementModelsData";

export default function EngagementModels() {
  const router = useRouter();

  return (
    <section
      id="engagement-models"
      className="relative z-10 mx-auto w-full max-w-[1200px] px-2 md:px-6 py-20 md:py-28"
    >
      {/* Section Header */}
      <div className="mb-14 flex flex-col items-center text-center md:mb-20">
        <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary md:text-xs">
          How We Work Together
        </p>

        <h2 className="mb-6 text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Engineering That
          <br className="hidden sm:block" />
          <span className="text-primary"> Fits Your Needs.</span>
        </h2>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Whether you&apos;re launching a new digital product, improving an existing
          application, or looking for ongoing engineering support, we shape the
          engagement around your requirements, priorities, and budget.
        </p>
      </div>

      {/* Engagement Models */}
      <div className="mb-20 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {models.map((model, index) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 md:p-8 transition-colors duration-300 ${
              model.highlighted
                ? "border-border bg-foreground text-background"
                : "border-border bg-card text-foreground hover:border-primary"
            }`}
          >
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-6">
                <div
                  className={`mb-6 flex h-11 w-11 items-center justify-center rounded-xl border ${
                    model.highlighted
                      ? "border-background/20 bg-primary text-primary-foreground"
                      : "border-border bg-muted text-foreground"
                  }`}
                >
                  <model.icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">
                  {model.name}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    model.highlighted
                      ? "text-background/75"
                      : "text-muted-foreground"
                  }`}
                >
                  {model.description}
                </p>
              </div>

              <div className="my-6 flex-grow border-y border-current/15 py-6">
                <ul className="space-y-3.5">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />

                      <span
                        className={`text-sm leading-relaxed ${
                          model.highlighted
                            ? "text-background/90"
                            : "text-foreground/85"
                        }`}
                      >
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => router.push("/contactus")}
                className={`mt-auto flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-bold transition-colors duration-200 ${
                  model.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border bg-muted text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {model.buttonText}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Typical Project Investments */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-20 rounded-2xl border border-border bg-muted/50 p-6 sm:p-10"
      >
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h3 className="mb-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            Typical Project Investments
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Get an idea of the starting budget for different types of projects.
            Every estimate is refined based on your actual requirements and
            project scope.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {typicalInvestments.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5 text-center transition-colors hover:border-primary"
            >
              <span className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                {item.name}
              </span>

              <span className="mb-2 text-xs text-muted-foreground">
                {item.timeline}
              </span>

              <span className="text-lg font-black tracking-tight text-foreground sm:text-xl">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
          These are indicative starting budgets, not fixed packages. Final
          estimates depend on functionality, integrations, data complexity,
          delivery requirements, and infrastructure needs. Third-party
          subscriptions and hosting costs may be additional.
        </p>
      </motion.div>

      {/* Engineering Capabilities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-20"
      >
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h3 className="mb-3 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
            Engineering Capabilities
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            We bring together the technologies and engineering practices
            relevant to your project, from frontend development to backend
            systems and AI integration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <div
              key={capability}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />

              <span className="text-sm font-semibold text-foreground/85">
                {capability}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Custom Engagement CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl border border-border bg-foreground p-8 text-background sm:p-10 md:flex-row"
      >
        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-background/20 bg-primary text-primary-foreground">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </div>

          <div>
            <h4 className="mb-2 text-xl font-bold text-background">
              Have a project in mind?
            </h4>

            <p className="max-w-xl text-sm leading-relaxed text-background/75 sm:text-base">
              Tell us what you&apos;re planning, what you&apos;re trying to solve, and
              where you need technical help. We&apos;ll discuss a suitable approach
              and provide a clear project estimate.
            </p>
          </div>
        </div>

        <button
          onClick={() => router.push("/contactus")}
          className="relative z-10 flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 md:px-8"
        >
          Discuss Your Project
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
