import { CheckCircle2 } from "lucide-react";

const deliveryStandards = [
  "Responsive, mobile-first implementation",
  "Secure authentication and data handling",
  "Deployment and release handover",
  "Technical documentation and setup guidance",
  "Source-code and account ownership terms",
  "Defined post-launch support and warranty",
];

export function DeliveryStandards() {
  return (
    <section
      className="border-b border-border bg-background"
      id="delivery-standards"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            05 · Project handover
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            The details that matter beyond development.
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            A project does not end when the code is written.
            Deployment, documentation, ownership and post-launch
            responsibilities should be clear too.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {deliveryStandards.map((item) => (
            <div
              className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              key={item}
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />

              <span className="text-sm font-medium leading-relaxed text-foreground">
                {item}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Exact deliverables, warranty coverage, acceptance criteria,
          exclusions and handover obligations are agreed in the
          project proposal or service agreement. Post-launch
          support is subject to the agreed scope.
        </p>
      </div>
    </section>
  );
}
