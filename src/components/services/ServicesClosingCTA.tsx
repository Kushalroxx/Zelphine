import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ServicesClosingCTA() {
  return (
    <section className="border-t-2 border-foreground bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            Start with the problem
          </p>

          <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
            What are you looking to build or improve?
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Share your goals, current setup and constraints.
            We will discuss the requirements, identify a
            suitable approach and outline the next steps.
          </p>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            <Link className="hover:text-foreground hover:underline" href="/about">
              About Zelphine
            </Link>
            <Link className="hover:text-foreground hover:underline" href="/insights">
              Engineering insights
            </Link>
            <Link className="hover:text-foreground hover:underline" href="/case-studies">
              Case studies
            </Link>
            <Link className="hover:text-foreground hover:underline" href="/showcase">
              Website showcase
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-7 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href="/contactus"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            className="inline-flex h-12 items-center justify-center rounded-lg border border-border bg-card px-6 text-sm font-bold text-foreground transition-colors hover:bg-muted"
            href="mailto:info@zelphine.com"
          >
            Email Zelphine
          </a>
        </div>
      </div>
    </section>
  );
}
