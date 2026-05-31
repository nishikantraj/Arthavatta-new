import { Link } from "react-router-dom";
import { SiteLayout } from "@/components/site/Layout";
import heroImg from "@/assets/hero-team.jpg";
import mapImg from "@/assets/global-map.jpg";
import { ShieldCheck, Globe2, Lock, Calculator, Scale, FileCheck, Gavel, Star, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  { icon: Calculator, title: "Finance & Accounting", desc: "Bookkeeping, MIS, payroll, AR/AP, financial reporting under IFRS, GAAP & Ind-AS." },
  { icon: FileCheck, title: "Taxation", desc: "Direct & indirect tax, GST, VAT, corporate tax, international tax & NRI advisory." },
  { icon: Scale, title: "Corporate Compliance", desc: "Company incorporation, ROC filings, secretarial services, FEMA & RBI compliance." },
  { icon: Gavel, title: "Paralegal Services", desc: "Contract drafting, legal due diligence, documentation and regulatory support." },
];

const countries = [
  { flag: "🇮🇳", name: "India", note: "GST · MCA · Income Tax · FEMA" },
  { flag: "🇦🇪", name: "UAE", note: "Corporate Tax · VAT · Free Zone setup" },
  { flag: "🇸🇦", name: "Saudi Arabia", note: "ZATCA · Zakat · E-Invoicing" },
  { flag: "🇺🇸", name: "USA", note: "Federal & State Tax · IRS · LLC / C-Corp" },
];

const reasons = [
  { t: "Multi-jurisdiction expertise", d: "One partner for compliance across 4 countries." },
  { t: "Confidentiality first", d: "Strict NDAs, ISO-aligned data security." },
  { t: "Senior-led delivery", d: "Engagements led by CAs, CPAs and legal experts." },
  { t: "Transparent pricing", d: "Fixed monthly retainers — no surprises." },
];

const testimonials = [
  { q: "Arthavatta transformed our Dubai entity's compliance. Truly hands-off for us.", a: "Priya Mehta", r: "CFO, FinTech startup" },
  { q: "Their cross-border tax structuring saved us months and significant costs.", a: "Ahmed Al-Rashid", r: "MD, KSA trading group" },
  { q: "Reliable, responsive, and deeply technical. Our go-to compliance partner.", a: "James Carter", r: "Founder, US-India SaaS" },
];

export default function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        <div className="container-prose grid lg:grid-cols-2 gap-12 py-20 md:py-28 items-center">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-gold mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> IT Business Centre & ITeS Provider
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]">
              Expert Finance, Taxation & Compliance Solutions Across <span className="text-gold">India, UAE, KSA & USA</span>
            </h1>
            <p className="mt-6 text-lg text-white/80 max-w-xl">
              Arthavatta Consulting helps SMEs, startups, enterprises and NRIs grow with confidence — through outsourced financial, tax and legal expertise that scales across borders.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md bg-gold-gradient px-6 py-3 text-sm font-semibold text-gold-foreground shadow-elegant hover:-translate-y-0.5 transition-transform">
                Get Free Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                Explore Services
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-5 text-xs text-white/70">
              <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-gold" /> Strictly Confidential</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-gold" /> 100% Compliant</div>
              <div className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-gold" /> 4-Country Coverage</div>
            </div>
          </div>
          <div className="relative fade-up">
            <div className="absolute -inset-4 rounded-2xl bg-gold/20 blur-2xl" />
            <img src={heroImg} alt="Arthavatta consulting team in boardroom" width={1600} height={1024} className="relative rounded-2xl shadow-elegant border border-white/10" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-28">
        <div className="container-prose">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">What we do</div>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">A complete back-office for ambitious businesses</h2>
            <p className="mt-4 text-muted-foreground">Four core practices, delivered by senior professionals, with global jurisdictional depth.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="group rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy text-navy-foreground group-hover:bg-gold group-hover:text-gold-foreground transition-colors">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg text-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">Learn more <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL */}
      <section className="relative py-20 md:py-28 bg-navy text-navy-foreground overflow-hidden">
        <img src={mapImg} alt="" aria-hidden="true" loading="lazy" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="container-prose relative">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Global Presence</div>
            <h2 className="mt-3 text-3xl md:text-4xl">One partner. Four jurisdictions.</h2>
            <p className="mt-4 text-white/70">Local expertise in every region we serve — so you stay compliant wherever you operate.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c) => (
              <div key={c.name} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all hover:border-gold/50">
                <div className="text-4xl">{c.flag}</div>
                <div className="mt-4 text-xl font-bold">{c.name}</div>
                <div className="mt-1 text-sm text-white/60">{c.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20 md:py-28">
        <div className="container-prose grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Why Arthavatta</div>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">Built for businesses that can't afford mistakes</h2>
            <p className="mt-4 text-muted-foreground">We combine deep regulatory knowledge with a service ethic that's senior-led and fully accountable.</p>
            <ul className="mt-8 space-y-5">
              {reasons.map((r) => (
                <li key={r.t} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <div className="font-semibold text-navy">{r.t}</div>
                    <div className="text-sm text-muted-foreground">{r.d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { n: "15+", l: "Years combined experience" },
              { n: "200+", l: "Clients served" },
              { n: "4", l: "Countries covered" },
              { n: "99%", l: "Client retention" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-border bg-card p-8 text-center shadow-card">
                <div className="text-4xl font-bold text-navy">{s.n}</div>
                <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Client Voices</div>
            <h2 className="mt-3 text-3xl md:text-4xl text-navy">Trusted by founders and CFOs worldwide</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.a} className="rounded-xl bg-card p-7 shadow-card">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-foreground/80 leading-relaxed">"{t.q}"</p>
                <div className="mt-6 border-t border-border pt-4">
                  <div className="font-semibold text-navy">{t.a}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-24">
        <div className="container-prose">
          <div className="relative overflow-hidden rounded-2xl bg-hero-gradient p-10 md:p-16 text-white shadow-elegant">
            <div className="relative max-w-3xl">
              <h2 className="text-3xl md:text-4xl">Ready to simplify finance, tax & compliance?</h2>
              <p className="mt-4 text-white/80">Book a complimentary 30-minute consultation. We'll map your obligations across geographies and design a plan that fits.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="rounded-md bg-gold-gradient px-6 py-3 text-sm font-semibold text-gold-foreground shadow-elegant">Get Free Consultation</Link>
                <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer" className="rounded-md border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold hover:bg-white/10">Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
