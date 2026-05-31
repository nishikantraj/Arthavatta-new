import { SiteLayout, PageHeader } from "@/components/site/Layout";
import { TrendingUp } from "lucide-react";

const cases = [
  { tag: "UAE · Corporate Tax", t: "Helped a 200-employee Dubai FZ company implement Corporate Tax", r: "Saved AED 1.2M in first-year liabilities through optimal structuring and ESR compliance." },
  { tag: "India → USA · Expansion", t: "Set up Delaware C-Corp for an Indian SaaS startup", r: "End-to-end incorporation, IRS EIN, transfer pricing and ongoing US bookkeeping in under 30 days." },
  { tag: "KSA · ZATCA E-Invoicing", t: "Phase-2 e-invoicing rollout for a Riyadh trading group", r: "Integration with ERP completed ahead of deadline; zero non-compliance penalties." },
  { tag: "India · Virtual CFO", t: "Monthly MIS and fundraise readiness for a Series-A startup", r: "Investor-ready financials, cap-table modelling and due-diligence support across 6 months." },
  { tag: "NRI · Tax Advisory", t: "DTAA optimisation for an NRI based in the UAE", r: "Recovered ₹18L of excess withholding tax via correct treaty positions and filings." },
  { tag: "USA · Multi-state Tax", t: "Sales tax nexus study for an e-commerce brand", r: "Mapped 14-state exposure, registered, and automated monthly remittance." },
];

export default function Cases() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Case Studies" title="Outcomes, not just deliverables." subtitle="A selection of recent engagements across our four core practices." />
      <section className="py-20">
        <div className="container-prose grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <article key={c.t} className="group rounded-xl border border-border bg-card p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
              <div className="text-xs uppercase tracking-wider text-primary font-semibold">{c.tag}</div>
              <h3 className="mt-3 text-lg text-navy leading-snug">{c.t}</h3>
              <div className="mt-5 flex gap-3 text-sm text-muted-foreground">
                <TrendingUp className="h-5 w-5 text-gold shrink-0" /> {c.r}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
