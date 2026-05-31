import { Link } from "react-router-dom";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import financeImg from "@/assets/finance.jpg";
import { useState } from "react";
import { Calculator, FileCheck, Scale, Gavel, Check } from "lucide-react";

const tabs = [
  {
    id: "finance", icon: Calculator, label: "Finance & Accounting",
    desc: "End-to-end finance operations — from books to board-ready MIS.",
    items: ["Bookkeeping & general ledger", "Accounts payable & receivable", "Payroll processing", "Monthly MIS & dashboards", "Financial statement preparation (IFRS, GAAP, Ind-AS)", "Virtual CFO services"],
  },
  {
    id: "tax", icon: FileCheck, label: "Taxation",
    desc: "Direct, indirect and international tax — strategy, filing and litigation support.",
    items: ["GST / VAT / Sales Tax compliance", "Corporate income tax filings", "Transfer pricing & cross-border structuring", "NRI tax advisory & DTAA", "ZATCA & e-invoicing (KSA)", "US federal & state filings"],
  },
  {
    id: "compliance", icon: Scale, label: "Corporate Compliance",
    desc: "Stay 100% compliant across jurisdictions — without the headache.",
    items: ["Company incorporation (LLC, LLP, Pvt Ltd, Free Zone, C-Corp)", "Annual ROC / MCA filings", "Company secretarial services", "FEMA & RBI compliance", "ESR & UBO filings (UAE)", "Drafting of MOA, AOA, resolutions"],
  },
  {
    id: "paralegal", icon: Gavel, label: "Paralegal Services",
    desc: "Reliable legal support for everyday business documentation.",
    items: ["Contract drafting & review", "Legal due diligence", "NDA, MoU, employment agreements", "Regulatory filings & licensing", "Litigation documentation support", "IP & trademark coordination"],
  },
];

export default function Services() {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;
  return (
    <SiteLayout>
      <PageHeader eyebrow="Our Services" title="Four practices. One trusted partner." subtitle="Choose a service to explore what we deliver, and how we deliver it across India, UAE, KSA and USA." />

      <section className="py-16">
        <div className="container-prose">
          <div className="flex flex-wrap gap-2 border-b border-border">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors ${active === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                <t.icon className="h-4 w-4" /> {t.label}
              </button>
            ))}
          </div>

          <div key={current.id} className="mt-10 grid lg:grid-cols-2 gap-12 items-center fade-up">
            <div>
              <h2 className="text-3xl text-navy">{current.label}</h2>
              <p className="mt-4 text-muted-foreground">{current.desc}</p>
              <ul className="mt-6 space-y-3">
                {current.items.map((i) => (
                  <li key={i} className="flex gap-3"><Check className="h-5 w-5 text-gold shrink-0 mt-0.5" /><span className="text-sm">{i}</span></li>
                ))}
              </ul>
              <Link to="/contact" className="mt-8 inline-flex rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card">Discuss your needs</Link>
            </div>
            <img src={financeImg} alt={current.label} width={1200} height={800} loading="lazy" className="rounded-xl shadow-elegant" />
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
