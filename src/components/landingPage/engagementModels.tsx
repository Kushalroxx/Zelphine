"use client";

import { motion } from "framer-motion";
import {
  Blocks,
  Laptop,
  Repeat,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "nextjs-toploader/app";

const models = [
  {
    id: "improve",
    icon: Blocks,
    name: "Improve an Existing Product",
    description:
      "Have an existing website, application, or business platform that needs improvement? We help extend its capabilities, resolve technical issues, modernize existing code, and integrate new technologies without unnecessarily rebuilding what already works.",
    points: [
      "Add new features and application modules",
      "Integrate AI capabilities and automation",
      "Improve performance and resolve bugs",
      "Refactor and modernize existing codebases",
      "Connect APIs, payment systems, and services",
    ],
    buttonText: "Improve My Product",
    highlighted: false,
  },
  {
    id: "build",
    icon: Laptop,
    name: "Build a New Product",
    description:
      "Turn your idea into a working digital product. From business websites and e-commerce platforms to SaaS applications and AI-powered solutions, we help plan, develop, and launch software around your requirements.",
    points: [
      "Build business websites and landing pages",
      "Develop e-commerce stores and marketplaces",
      "Launch SaaS products and MVPs",
      "Create AI-powered applications",
      "Develop custom business platforms",
    ],
    buttonText: "Build My Product",
    highlighted: true,
  },
  {
    id: "partner",
    icon: Repeat,
    name: "Ongoing Engineering Support",
    description:
      "Need technical support beyond a single project? Work with us on an ongoing basis to develop new features, improve existing systems, maintain applications, and address evolving technical requirements.",
    points: [
      "Continuous feature development",
      "Codebase maintenance and improvements",
      "Technical consultation and guidance",
      "Performance and infrastructure improvements",
      "Long-term product development support",
    ],
    buttonText: "Discuss Ongoing Support",
    highlighted: false,
  },
];

const typicalInvestments = [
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

const capabilities = [
  "Responsive Web Development",
  "UI/UX Implementation",
  "Authentication & Authorization",
  "API Development & Integration",
  "Database Architecture",
  "Cloud Deployment",
  "Performance Optimization",
  "Technical SEO",
  "Analytics Integration",
  "AI & LLM Integration",
  "Codebase Modernization",
  "Maintenance & Support",
];

export default function EngagementModels() {
  const router = useRouter();

  return (
    <section
      id="engagement-models"
      className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="mb-16 flex flex-col items-center text-center md:mb-20">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary md:text-xs">
          How We Work Together
        </div>

        <h2 className="mb-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          Engineering That
          <br className="hidden sm:block" />
          <span className="text-primary">Fits Your Needs.</span>
        </h2>

        <p className="max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg">
          Whether you're launching a new digital product, improving an existing
          application, or looking for ongoing engineering support, we shape the
          engagement around your requirements, priorities, and budget.
        </p>
      </div>

      {/* Engagement Models */}
      <div className="mb-24 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8">
        {models.map((model, index) => (
          <motion.div
            key={model.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
            className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-300 ${
              model.highlighted
                ? "border-white/10 bg-slate-900 text-white shadow-2xl shadow-primary/20 md:-translate-y-2"
                : "border-slate-200 bg-white text-slate-900 shadow-sm hover:border-primary/30 hover:shadow-xl"
            }`}
          >
            {model.highlighted && (
              <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/20 blur-[80px]" />
            )}

            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-6">
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${
                    model.highlighted
                      ? "border border-primary/20 bg-primary/10 text-primary"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <model.icon className="h-6 w-6" />
                </div>

                <h3 className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">
                  {model.name}
                </h3>

                <p
                  className={`text-sm leading-relaxed ${
                    model.highlighted
                      ? "text-slate-300"
                      : "text-slate-600"
                  }`}
                >
                  {model.description}
                </p>
              </div>

              <div className="my-6 flex-grow border-y border-current/10 py-6">
                <ul className="space-y-4">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          model.highlighted
                            ? "text-primary"
                            : "text-primary"
                        }`}
                      />

                      <span
                        className={`text-sm leading-relaxed ${
                          model.highlighted
                            ? "text-slate-200"
                            : "text-slate-700"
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
                className={`mt-auto flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold transition-all duration-300 ${
                  model.highlighted
                    ? "bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90"
                    : "bg-slate-100 text-slate-900 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {model.buttonText}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
        className="mb-24 rounded-3xl border border-slate-200/80 bg-slate-50 p-6 sm:p-10"
      >
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h3 className="mb-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Typical Project Investments
          </h3>

          <p className="text-sm leading-relaxed text-slate-500 sm:text-base">
            Get an idea of the starting budget for different types of projects.
            Every estimate is refined based on your actual requirements and
            project scope.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {typicalInvestments.map((item) => (
            <div
              key={item.name}
              className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
            >
              <span className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                {item.name}
              </span>

              <span className="mb-2 text-xs text-slate-500">
                {item.timeline}
              </span>

              <span className="text-lg font-black tracking-tight text-slate-900 sm:text-xl">
                {item.price}
              </span>
            </div>
          ))}
        </div>

        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-slate-500 sm:text-sm">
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
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h3 className="mb-3 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Engineering Capabilities
          </h3>

          <p className="text-sm leading-relaxed text-slate-500 sm:text-base">
            We bring together the technologies and engineering practices
            relevant to your project, from frontend development to backend
            systems and AI integration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {capabilities.map((capability) => (
            <div
              key={capability}
              className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition-colors hover:border-primary/30"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />

              <span className="text-sm font-semibold text-slate-700">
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
        className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-[#111115] to-slate-900 p-8 text-white shadow-2xl sm:p-10 md:flex-row"
      >
        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
            <MessageSquare className="h-6 w-6 text-white" />
          </div>

          <div>
            <h4 className="mb-2 text-xl font-bold text-white">
              Have a project in mind?
            </h4>

            <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Tell us what you're planning, what you're trying to solve, and
              where you need technical help. We'll discuss a suitable approach
              and provide a clear project estimate.
            </p>
          </div>
        </div>

        <button
          onClick={() => router.push("/contactus")}
          className="relative z-10 flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 md:px-8"
        >
          Discuss Your Project
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
}