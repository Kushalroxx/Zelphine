import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy | Zelphine",
  description:
    "How Zelphine collects, uses, protects, and retains personal data across zelphine.com, project inquiries, and client engagements.",
  alternates: {
    canonical: "https://zelphine.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Zelphine",
    description:
      "Plain-language privacy commitments for zelphine.com visitors, prospective clients, and partners.",
    url: "https://zelphine.com/privacy",
    siteName: "Zelphine",
    type: "website",
  },
}

const LAST_UPDATED = "December 29, 2026"

const TOC = [
  { id: "scope", code: "01", label: "Scope & Who We Are" },
  { id: "collect", code: "02", label: "Data We Collect" },
  { id: "use", code: "03", label: "How We Use Data" },
  { id: "cookies", code: "04", label: "Cookies & Analytics" },
  { id: "client-systems", code: "05", label: "Client Systems & AI" },
  { id: "sharing", code: "06", label: "Sharing & Transfers" },
  { id: "security", code: "07", label: "Retention & Security" },
  { id: "rights", code: "08", label: "Your Privacy Rights" },
  { id: "children", code: "09", label: "Children's Privacy" },
  { id: "contact", code: "10", label: "Updates & Contact" },
] as const

const SUMMARY_ITEMS = [
  { label: "Promotional spam", value: "Never sent" },
  { label: "Data selling", value: "Never sold" },
  { label: "Inquiry response", value: "Under 24 hrs" },
  { label: "Headquarters", value: "West Bengal, India" },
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

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Legal · Privacy
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Last updated: {LAST_UPDATED}
            </p>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            We respect your privacy—no promotional spam, no selling personal
            information, and clear boundaries on how inquiry details and
            project data are handled across{" "}
            <span className="font-medium text-foreground">zelphine.com</span>.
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
          <aside className="lg:sticky  lg:top-24">
            <nav aria-label="Privacy policy contents" className="space-y-4">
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
                <p className="font-medium text-foreground">Privacy requests</p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  Questions, deletion requests, or grievances go directly to our
                  team.
                </p>
                <a
                  className="mt-2 block font-medium text-primary underline-offset-4 hover:underline"
                  href="mailto:info@zelphine.com"
                >
                  info@zelphine.com
                </a>
                <Link
                  className="mt-3 inline-flex items-center text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  href="/terms"
                >
                  Read Terms of Service →
                </Link>
              </div>
            </nav>
          </aside>

          <article className="max-w-3xl divide-y divide-border text-sm leading-7 text-muted-foreground sm:text-[15px]">
            <section className="space-y-3 pb-8 scroll-mt-24" id="scope">
              <SectionHeading code="01" title="Scope & Who We Are" />
              <p>
                This Privacy Policy explains how{" "}
                <strong className="font-medium text-foreground">
                  Zelphine
                </strong>{" "}
                (&ldquo;Zelphine,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                &ldquo;our&rdquo;), a remote-first custom software, SaaS, and AI
                engineering studio headquartered in Kolkata, West Bengal, India, handles
                information collected through{" "}
                <strong className="font-medium text-foreground">
                  zelphine.com
                </strong>
                , our engineering insights blog, contact forms, and direct
                communications.
              </p>
              <p>
                Separate hosted products, client deployments, or lab demos on
                subdomains (for example,{" "}
                <span className="font-mono text-xs text-foreground">
                  careersathi.labs.zelphine.com
                </span>
                ) may display their own product-specific privacy notices. Where
                a product has its own notice, that notice governs data submitted
                inside that product.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="collect">
              <SectionHeading code="02" title="Information We Collect" />
              <p>
                We collect only the information reasonably needed to respond to
                you, operate the website, and deliver requested engineering
                work:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  <strong className="font-medium text-foreground">
                    Inquiry &amp; contact details:
                  </strong>{" "}
                  Your name, email address, company or project context, selected
                  service area (such as SaaS/MVP, AI &amp; Agents, Internal
                  Tools, Web Platform, Upgrades, or Maintenance), message
                  content, and—only if you choose to share it or message us on
                  WhatsApp—your phone number.
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Client engagement &amp; billing records:
                  </strong>{" "}
                  If you hire Zelphine, we process contractual contact details,
                  billing addresses, tax identifiers, and payment references
                  under a separate written Statement of Work (SOW) or Master
                  Services Agreement (MSA).
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Technical &amp; usage data:
                  </strong>{" "}
                  Basic server logs and analytics events such as pages visited,
                  approximate region/country, referring URL, browser type,
                  device type, screen resolution, and IP address processed by
                  our hosting and analytics providers.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="use">
              <SectionHeading code="03" title="How We Use Information" />
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  Replying to your consultation requests, scoping calls, and
                  direct messages—with no unsolicited promotional spam.
                </li>
                <li>
                  Preparing feasibility reviews, architecture blueprints,
                  estimates, proposals, and invoices.
                </li>
                <li>
                  Operating, securing, and improving website speed, content, and
                  reliability.
                </li>
                <li>
                  Preventing abuse, spam submissions, or unauthorized access to
                  our forms and APIs.
                </li>
                <li>
                  Meeting legal, accounting, tax, or regulatory obligations.
                </li>
              </ul>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="cookies">
              <SectionHeading
                code="04"
                title="Cookies, Analytics & Third-Party Tools"
              />
              <p>
                We use minimal first- and third-party technologies to keep the
                site running and understand which pages and engineering articles
                are useful:
              </p>
              <div className="mt-3 overflow-hidden rounded-lg border border-border">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-border bg-muted/40 text-foreground">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Service</th>
                      <th className="px-4 py-2.5 font-medium">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-card">
                    <tr>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        Hosting &amp; CDN
                      </td>
                      <td className="px-4 py-2.5">
                        Serves web pages, handles HTTPS/TLS, and logs requests
                        for reliability and abuse protection (e.g., Vercel).
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        Analytics
                      </td>
                      <td className="px-4 py-2.5">
                        Measures aggregate traffic and page performance via
                        Google Analytics (gtag.js) using cookies or similar
                        identifiers.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        Content Delivery
                      </td>
                      <td className="px-4 py-2.5">
                        Loads blog articles and media assets hosted on our CMS
                        (e.g., Sanity).
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        Direct Messaging
                      </td>
                      <td className="px-4 py-2.5">
                        If you click our WhatsApp link (+91 85150 13506), your
                        message is processed under WhatsApp&apos;s own privacy
                        policy.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="pt-1">
                You can block or delete cookies anytime in your browser
                settings, and you can opt out of Google Analytics tracking using
                Google&apos;s browser add-on or privacy controls.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="client-systems">
              <SectionHeading
                code="05"
                title="Client Systems, Credentials & AI Data"
              />
              <p>
                Consistent with our transparency standard, payment gateways,
                APIs, databases, cloud accounts, and third-party services built
                for client engagements are set up so{" "}
                <strong className="font-medium text-foreground">
                  you retain administrative control long-term
                </strong>
                . Avoid sending production passwords, secret API keys, or
                regulated personal data through our public website contact form;
                we share secure channels or an NDA during project onboarding.
              </p>
              <p>
                We do not sell client code, confidential briefs, or private
                datasets, and we do not use them to train our own public AI
                models. When a project integrates third-party AI APIs (such as
                cloud LLM providers), data handling and zero-retention settings
                follow the selected provider&apos;s terms and the signed SOW.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="sharing">
              <SectionHeading
                code="06"
                title="Data Sharing & International Transfers"
              />
              <p>
                We share personal information only with trusted service
                providers strictly required to operate our website, email,
                analytics, or invoicing—or where disclosure is required by law,
                court order, or to protect legal rights and prevent fraud. We
                never sell or rent personal data to brokers or advertisers.
              </p>
              <p>
                Because Zelphine operates remote-first globally (primarily
                across IST and EST time zones), information you submit may be
                processed on cloud servers located outside India or your home
                country. Where cross-border processing occurs, we rely on
                reputable infrastructure providers with reasonable technical and
                organizational safeguards.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="security">
              <SectionHeading code="07" title="Retention & Security" />
              <p>
                We apply reasonable security practices—including HTTPS
                encryption in transit, access controls, and least-privilege
                handling of credentials—to protect personal data against
                unauthorized access, alteration, or loss. No internet
                transmission or storage system can be guaranteed completely
                risk-free.
              </p>
              <p>
                Project inquiries that do not lead to an engagement are kept
                only as long as reasonably necessary to respond, follow up on
                your active request, or comply with legal recordkeeping.
                Contract and invoicing records are retained for the periods
                required under applicable tax and accounting laws.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="rights">
              <SectionHeading code="08" title="Your Privacy Rights" />
              <p>
                Depending on where you live—including under India&apos;s
                Information Technology Act, 2000 and the Digital Personal Data
                Protection Act, 2023 framework (as operational rules phase in
                through May 2027), as well as comparable international laws—you
                may request to:
              </p>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-primary">
                <li>Access a summary of personal data we hold about you.</li>
                <li>Correct inaccurate or outdated personal information.</li>
                <li>
                  Delete personal information where we no longer have a lawful
                  basis or business need to retain it.
                </li>
                <li>
                  Withdraw consent for optional processing or communications.
                </li>
                <li>
                  Raise a grievance or privacy complaint with us before
                  escalating to a relevant authority.
                </li>
              </ul>
              <p>
                To exercise any of these rights, email{" "}
                <a
                  className="font-medium text-primary underline-offset-4 hover:underline"
                  href="mailto:info@zelphine.com"
                >
                  info@zelphine.com
                </a>{" "}
                with the subject line &ldquo;Privacy Request.&rdquo; We may ask
                for reasonable verification before releasing or erasing records.
              </p>
            </section>

            <section className="space-y-3 py-8 scroll-mt-24" id="children">
              <SectionHeading code="09" title="Children's Privacy" />
              <p>
                zelphine.com and our custom software engineering services are
                intended for businesses, founders, and adults—not individuals
                under 18. We do not knowingly collect personal data from minors
                through this site. If you believe a minor has submitted personal
                data via our contact channels, email us and we will promptly
                delete it.
              </p>
            </section>

            <section className="space-y-4 pt-8 scroll-mt-24" id="contact">
              <SectionHeading code="10" title="Updates & Contact" />
              <p>
                We may update this Privacy Policy as our site, services, or
                applicable laws change. Material changes will be reflected by
                updating the date at the top of this page.
              </p>
              <div className="rounded-lg border border-border bg-card p-5 text-sm">
                <p className="font-semibold text-foreground">
                  Zelphine — Privacy &amp; Grievance Contact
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
                      WhatsApp 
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
                      Kolkata,West Bengal, India
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wide">
                      Response target
                    </dt>
                    <dd className="mt-0.5">Under 24 hours (EST &amp; IST)</dd>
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