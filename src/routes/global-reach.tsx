import { Link } from "react-router-dom";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import mapImg from "@/assets/global-map.jpg";

const regions = [
  { flag: "🇮🇳", n: "India", b: "Our home market. Deep expertise in GST, MCA, Income Tax, FEMA and RBI compliance. Ideal for startups, MSMEs and NRIs needing back-office and inbound investment support." },
  { flag: "🇦🇪", n: "United Arab Emirates", b: "Mainland & Free Zone incorporation, Corporate Tax registration, VAT, ESR, UBO and economic substance — Dubai and Abu Dhabi expertise." },
  { flag: "🇸🇦", n: "Saudi Arabia (KSA)", b: "ZATCA compliance, Zakat, e-invoicing (Fatoorah), corporate tax and entity setup aligned with Vision 2030 reforms." },
  { flag: "🇺🇸", n: "United States", b: "LLC and C-Corp formation, IRS federal filings, multi-state sales tax, EIN and bookkeeping for US-based ventures and Indian founders going global." },
];

export default function Global() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Global Reach" title="One partner. Four jurisdictions. Zero compromises." subtitle="Wherever your business operates, we bring local regulatory depth and globally consistent service." />
      <section className="py-16">
        <div className="container-prose">
          <img src={mapImg} alt="Global presence map" width={1600} height={900} loading="lazy" className="rounded-xl shadow-elegant" />
        </div>
      </section>
      <section className="pb-20">
        <div className="container-prose grid gap-6 md:grid-cols-2">
          {regions.map((r) => (
            <div key={r.n} className="rounded-xl border border-border bg-card p-8 shadow-card">
              <div className="text-4xl">{r.flag}</div>
              <h3 className="mt-4 text-2xl text-navy">{r.n}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{r.b}</p>
            </div>
          ))}
        </div>
        <div className="container-prose mt-12 text-center">
          <Link to="/contact" className="inline-flex rounded-md bg-gold-gradient px-6 py-3 text-sm font-semibold text-gold-foreground shadow-elegant">Start a cross-border conversation</Link>
        </div>
      </section>
    </SiteLayout>
  );
}
