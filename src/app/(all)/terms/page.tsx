import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of Service | Zelphine",
  description:
    "Terms governing use of zelphine.com, engineering insights, interactive demos, and how Zelphine handles client software engagements.",
  alternates: {
    canonical: "https://zelphine.com/terms",
  },
  openGraph: {
    title: "Terms of Service | Zelphine",
    description:
      "Website terms, IP ownership principles, project scope notes, and governing law for Zelphine.",
    url: "https://zelphine.com/terms",
    siteName: "Zelphine",
    type: "website",
  },
}

const LAST_UPDATED = "December 29, 2026"

const TOC = [
  { id: "acceptance", code: "01", label: "Acceptance & Scope" },
  { id: "services", code: "02", label: "Services & Estimates" },
  { id: "demos", code: "03", label: "Content & Live Demos" },
  { id: "acceptable-use", code: "04", label: "Acceptable Use" },
  { id: "ip", code: "05", label: "IP & Client Ownership" },
  { id: "payments", code: "06", label: "Billing & Changes" },
  { id: "third-party", code: "07", label: "Third-Party & AI" },
  { id: "confidentiality", code: "08", label: "Confidentiality" },
  { id: "liability", code: "09", label: "Disclaimers & Liability" },
  { id: "governing-law", code: "10", label: "Termination & Law" },
  { id: "contact", code: "11", label: "Updates & Contact" },
] as const

const SUMMARY_ITEMS = [
  { label: "Custom code IP", value: "Yours on full payment" },
  { label: "Pricing on site", value: "Starting estimates" },
  { label: "Credentials", value: "Client-controlled" },
  { label: "Governing law", value: "India (West Bengal)" },
] as const

function SectionHeading({
  code,
  title,
}: {
  code: string
  title: string
}) {
  return (
    <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
      <span className="font-mono text-xs font-medium text-primary">{code}</span>
      <span>{title}</span>
    </h2>
  )
}

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Legal · Terms
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Terms of Service
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            These terms govern your use of{" "}
            <span className="font-medium text-foreground">zelphine.com</span>,
            our articles, and public demos—plus the baseline rules for custom
            software, SaaS, and AI work until superseded by a signed project
            agreement.
          </p>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
            {SUMMARY_ITEMS.map((item) => (
              <div className="bg-card px-4 py-3" key={item.label}>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-24">
            <nav aria-label="Terms of service contents" className="space-y-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                On this page
              </p>
              <ol className="space-y-1.5 border-l border-border">
                {TOC.map((item) => (
                  <li key={item.id}>
                    <a
                      className="-ml-px flex items-baseline gap-2.5 border-l border-transparent py-1 pl-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      href={`#${item.id}`}
                    >
                      <span className="font-mono text-[11px] text-primary/80">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>

              <div className="rounded-lg border border-border bg-card p-4 text-xs">
                <p className="font-medium text-foreground">Need an NDA or SOW?</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  Reach out before sharing repositories, credentials, or
                  sensitive specs.
                </p>
                <Link
                  className="mt-2 block font-medium text-primary underline-offset-4 hover:underline"
                  href="/contactus"
                >
                  Contact Zelphine →
                </Link>
                <Link
                  className="mt-3 inline-flex items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  href="/privacy"
                >
                  Read Privacy Policy →
                </Link>
              </div>
            </nav>
          </aside>

          <article className="max-w-3xl divide-y divide-border text-sm leading-7 text-muted-foreground sm:text-[15px]">
            <section className="space-y-3 pb-8 scroll-mt-24" id="acceptance">
              <SectionHeading code="01" title="Acceptance & Scope" />
              <p>
                By accessing or using{" "}
                <strong className="font-medium text-foreground">
                  zelphine.com
                </strong>{" "}
                (the &ldquo;Site&rdquo;), operated by{" "}
                <strong className="font-medium text-foreground">
                  Zelphine
                </strong>
                , you agree to these Terms of Service and our{" "}
                <Link
                  className="font-medium text-primary underline-offset-4 hover:underline"
                  href="/privacy"
                >
                  Privacy Policy
                </Link>
                . If you do not agree, do not use the Site.
              </p>
              <p>
                Paid engineering engagements—including sprints, MVPs, AI
                applications, upgrades, and maintenance—are governed by a
                separate signed Proposal, Statement of Work (SOW), or Master
                Services Agreement (MSA). If there is any conflict between these
                website Terms and a signed client agreement, the signed
                agreement controls.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="services">
              <SectionHeading code="02" title="Services & Estimates" />
              <p>
                Zelphine provides custom software engineering, full-stack web
                platforms, SaaS/MVP development, AI pipelines and agents,
                internal business tools, refactoring, and ongoing engineering
                support.
              </p>
              <p>
                Starting budgets, sprint durations, and delivery timelines shown
                on the Site are{" "}
                <strong className="font-medium text-foreground">
                  indicative estimates only
                </strong>{" "}
                and do not constitute a binding offer or fixed-price quote.
                Final scope, deliverables, milestones, fees, and timelines are
                confirmed exclusively in writing after technical discovery.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="demos">
              <SectionHeading
                code="03"
                title="Website Content & Interactive Demos"
              />
              <p>
                Engineering articles, case studies, architecture write-ups, and
                interactive UI showcases or sandboxes published on{" "}
                <span className="font-mono text-xs text-foreground">
                  zelphine.com
                </span>{" "}
                or demo subdomains are provided for informational and
                demonstration purposes only.
              </p>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                <li>
                  Public demos carry no uptime guarantee or SLA and may be
                  reset, modified, or taken offline at any time.
                </li>
                <li>
                  Do not upload confidential business files, credentials, or
                  real sensitive personal data into public showcase demos.
                </li>
                <li>
                  Technical blog posts reflect engineering guidance at the time
                  of publication and are not legal, compliance, or security
                  audits for your specific system.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="acceptable-use">
              <SectionHeading code="04" title="Acceptable Use" />
              <p>When using the Site, you agree not to:</p>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                <li>
                  Probe, scan, attack, or attempt to bypass authentication, rate
                  limits, or security controls.
                </li>
                <li>
                  Scrape content at abusive rates or automate spam submissions
                  through our inquiry forms.
                </li>
                <li>
                  Submit unlawful, defamatory, infringing, or malicious payloads
                  (including malware or prompt-injection attacks aimed at
                  disrupting live systems).
                </li>
                <li>
                  Impersonate another person or misrepresent your authority to
                  act for a company.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="ip">
              <SectionHeading
                code="05"
                title="Intellectual Property & Client Ownership"
              />
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  <strong className="font-medium text-foreground">
                    Site &amp; brand assets:
                  </strong>{" "}
                  All text, graphics, visual systems, case-study copy, logos,
                  and code powering zelphine.com belong to Zelphine or its
                  licensors and may not be copied or redistributed without
                  written permission.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Custom client deliverables:
                  </strong>{" "}
                  Unless a signed SOW states otherwise, custom code, designs,
                  and deliverables created exclusively for a client transfer to
                  the client{" "}
                  <strong className="font-medium text-foreground">
                    upon receipt of full payment
                  </strong>
                  . Until paid in full, Zelphine retains ownership.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Pre-existing tools &amp; open source:
                  </strong>{" "}
                  Zelphine retains rights to pre-existing internal templates,
                  utilities, and general know-how (granting clients a perpetual,
                  royalty-free license to use whatever is embedded in their
                  deliverable). Open-source packages remain governed by their
                  respective licenses.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Account &amp; credential control:
                  </strong>{" "}
                  Payment gateways, databases, APIs, domains, and cloud
                  infrastructure are configured so the client retains direct
                  administrative ownership long-term.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="payments">
              <SectionHeading
                code="06"
                title="Payments, Milestones & Scope Changes"
              />
              <p>
                Project invoicing follows the milestone or sprint schedule
                stated in the applicable SOW or invoice. Unless explicitly
                bundled in writing:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                <li>
                  Third-party cloud hosting, database plans, domain renewals,
                  payment-gateway fees, and AI API usage are billed directly to
                  the client.
                </li>
                <li>
                  Additional features or changes outside the agreed scope are
                  estimated and approved in writing before implementation.
                </li>
                <li>
                  Applicable taxes (including GST where levied) are stated on
                  invoices, and overdue invoices may pause active work until
                  settled.
                </li>
                <li>
                  Refunds, deposit non-refundability, and cancellation fees for
                  work already performed are governed by the signed SOW.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="third-party">
              <SectionHeading
                code="07"
                title="Third-Party Services & AI Systems"
              />
              <p>
                Modern web and AI systems rely on third-party providers (such as
                cloud platforms, payment gateways, authentication providers, and
                LLM APIs). Zelphine is not responsible for outages, breaking API
                changes, price hikes, or policy changes imposed by those
                third-party providers.
              </p>
              <p>
                For AI-powered systems, model outputs are probabilistic and can
                contain errors or inaccuracies. Clients remain responsible for
                human oversight, domain testing, and legal/regulatory compliance
                before relying on AI outputs in financial, medical, legal,
                hiring, or other high-impact workflows.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="confidentiality">
              <SectionHeading code="08" title="Confidentiality" />
              <p>
                Both parties agree to treat non-public business plans,
                architecture specs, source code, and credentials shared during
                discovery or project delivery as confidential and to use them
                only to evaluate or perform the engagement. This does not apply
                to information that is already public, independently developed,
                or required to be disclosed by law. If you require a formal
                mutual NDA before sharing materials, request one before sending
                sensitive data.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="liability">
              <SectionHeading
                code="09"
                title="Warranties, Disclaimers & Limitation of Liability"
              />
              <p>
                The Site and all free content or demos are provided{" "}
                <strong className="font-medium text-foreground">
                  &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
                </strong>{" "}
                without warranties of any kind, whether express or implied,
                including merchantability, fitness for a particular purpose, or
                uninterrupted availability.
              </p>
              <p>
                To the maximum extent permitted by applicable law, Zelphine will
                not be liable for any indirect, incidental, special, punitive,
                or consequential damages—or loss of profits, revenue, data, or
                goodwill—arising out of or related to your use of the Site. For
                paid engagements, warranty periods (if any) and aggregate
                liability caps are defined in the signed SOW or MSA.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="governing-law">
              <SectionHeading
                code="10"
                title="Termination, Force Majeure & Governing Law"
              />
              <p>
                We may suspend or restrict access to the Site or public demos if
                you violate these Terms or create security risks. Neither party
                is liable for delays caused by events outside reasonable control
                (such as internet backbone failures, cloud outages, natural
                disasters, or government actions).
              </p>
              <p>
                These Terms are governed by the laws of{" "}
                <strong className="font-medium text-foreground">India</strong>,
                without regard to conflict-of-laws principles. Subject to any
                dispute-resolution clause in a signed client agreement, disputes
                arising from these website Terms are subject to the exclusive
                jurisdiction of the competent courts in{" "}
                <strong className="font-medium text-foreground">
                  West Bengal, India
                </strong>
                .
              </p>
            </section>

            <section className="space-y-4 pt-8 scroll-mt-24" id="contact">
              <SectionHeading code="11" title="Updates & Contact" />
              <p>
                We may revise these Terms periodically as our services evolve.
                Continued use of the Site after changes are posted constitutes
                acceptance of the revised Terms.
              </p>
              <div className="rounded-lg border border-border bg-card p-5 text-sm">
                <p className="font-semibold text-foreground">
                  Zelphine — Legal &amp; Project Contact
                </p>
                <dl className="mt-3 grid gap-2 text-muted-foreground sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wide">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        className="font-medium text-primary underline-offset-4 hover:underline"
                        href="mailto:info@zelphine.com"
                      >
                        info@zelphine.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wide">
                      WhatsApp / Direct
                    </dt>
                    <dd className="mt-0.5 font-medium text-foreground">
                      +91 85150 13506
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wide">
                      Location
                    </dt>
                    <dd className="mt-0.5">
                      Kolkata, West Bengal, India
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wide">
                      Start a conversation
                    </dt>
                    <dd className="mt-0.5">
                      <Link
                        className="font-medium text-primary underline-offset-4 hover:underline"
                        href="/contactus"
                      >
                        zelphine.com/contactus
                      </Link>
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  )
}