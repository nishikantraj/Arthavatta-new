import { SiteLayout, PageHeader } from "@/components/site/Layout";

const posts = [
  { c: "UAE", t: "UAE Corporate Tax: a practical 2026 checklist for Free Zone companies", d: "What qualifies as Qualifying Income, and how to document substance correctly." },
  { c: "India", t: "GST returns: 7 errors that trigger notices (and how to avoid them)", d: "Common reconciliation pitfalls between GSTR-1, 3B and 2B." },
  { c: "KSA", t: "ZATCA Phase 2: integration readiness for Tier-3 taxpayers", d: "Technical and compliance steps for smooth Fatoorah onboarding." },
  {
    c: "USA",
    t: "Delaware C-Corp vs LLC: choosing the right vehicle as an Indian founder",
    d: "Tax, fundraising and operational trade-offs explained.",
  },
  { c: "NRI", t: "DTAA explained: how NRIs in the UAE can avoid double taxation", d: "Treaty positions, TRC documentation and refund processes." },
  { c: "Compliance", t: "Annual filings calendar 2026 — India, UAE, KSA, USA at a glance", d: "Every deadline you can't afford to miss." },
];

export default function Blog() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Resources" title="Insights for finance, tax and compliance leaders." subtitle="Curated articles, regulatory updates and practical guides from our team." />
      <section className="py-20">
        <div className="container-prose grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.t} className="group rounded-xl border border-border bg-card overflow-hidden shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
              <div className="aspect-[16/9] bg-hero-gradient flex items-end p-5">
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-foreground">{p.c}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg text-navy leading-snug">{p.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
                <div className="mt-4 text-sm font-semibold text-primary">Read more →</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
