import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CASE_STUDIES } from "./servicesData";

export function ServicesSelectedWork() {
  return (
    <section
      className="border-b border-border bg-card"
      id="case-studies"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border/20 pb-7">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              04 · Selected work
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Projects and engineering work
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              A closer look at selected projects, the problems
              they address and the technical work involved.
            </p>
          </div>

          <Link
            className="inline-flex items-center gap-2 text-sm font-bold text-foreground underline underline-offset-4 hover:text-primary"
            href="/case-studies"
          >
            Explore all case studies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-border/20">
          {CASE_STUDIES.map((study) => (
            <article
              className="grid gap-3 py-7 md:grid-cols-[3.5rem_14rem_minmax(0,1fr)_13rem] md:items-start md:gap-6"
              key={study.number}
            >
              <span className="font-mono text-xs font-bold text-primary">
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

              <p className="font-mono text-xs font-semibold text-foreground md:text-right">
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
  );
}
