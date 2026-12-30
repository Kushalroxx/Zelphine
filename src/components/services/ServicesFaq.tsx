import { FAQS } from "./servicesData";

export function ServicesFaq() {
  return (
    <section className="bg-card" id="faq">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            06 · FAQs
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Questions before getting started
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Not sure which service fits your requirements?
            Tell us what you are trying to achieve and where
            you need technical help.
          </p>

          <a
            className="mt-5 inline-block text-sm font-bold text-foreground underline underline-offset-4 hover:text-primary"
            href="mailto:info@zelphine.com"
          >
            info@zelphine.com
          </a>
        </div>

        <div className="divide-y divide-border/20 border-y border-border/20">
          {FAQS.map((faq, index) => (
            <details
              className="group py-5"
              key={faq.question}
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>

                <span
                  aria-hidden="true"
                  className="shrink-0 font-mono text-xl font-normal text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="max-w-3xl pt-4 text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
