"use client";

import React, { useState } from "react";
import InViewAnimation from "../majorUi/inViewAnimation";
import HalftonePortrait from "./HalftonePortrait";
import { founders, type Founder } from "./foundersData";
import { ArrowUpRight, Linkedin } from "lucide-react";

function FounderCard({ founder }: { founder: Founder }) {
  const [hovered, setHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-primary"
    >
      {/* Fine joined-dot interactive portrait — unobstructed */}
      <div className="relative border-b border-border bg-muted">
        <HalftonePortrait
          src={founder.image}
          alt={`${founder.name} — ${founder.founderRole} & ${founder.devRole} at Zelphine`}
          isActive={hovered}
          columns={56}
          verticalBias={founder.verticalBias}
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              {founder.founderRole}
            </p>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-foreground">
              {founder.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-primary">
              {founder.devRole}
            </p>
          </div>

          <a
            href={founder.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${founder.name} on LinkedIn`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mb-3 font-mono text-[10px] leading-relaxed text-muted-foreground">
          {founder.credentials}
        </p>

        <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
          {founder.bio}
        </p>

        {/* Engineering focus & LinkedIn */}
        <div className="mt-auto flex flex-col gap-4 border-t border-border/20 pt-4">
          <p className="text-[11px] font-medium text-foreground/80">
            <span className="font-bold text-foreground">Built:</span>{" "}
            {founder.projects.join(" · ")}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {founder.focus.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-border/30 bg-muted px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground/85"
                >
                  {item}
                </span>
              ))}
            </div>

            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-foreground transition-colors hover:text-primary"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FoundersSection() {
  return (
    <section
      id="founders"
      aria-labelledby="founders-heading"
      className="border-t border-border py-20 md:py-28"
    >
      <div className="container mx-auto max-w-6xl">
        <InViewAnimation>
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">
                The Builders
              </p>
              <h2
                id="founders-heading"
                className="text-3xl font-extrabold tracking-tight text-foreground md:text-5xl"
              >
                Meet the <span className="text-primary">Founders</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              You work directly with the three engineers who founded Zelphine —
              no account managers, no hand-offs, just the people writing the
              code.
            </p>
          </div>
        </InViewAnimation>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {founders.map((founder, index) => (
            <InViewAnimation key={founder.id} delay={index * 0.1}>
              <FounderCard founder={founder} />
            </InViewAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}
