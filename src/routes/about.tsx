import { Link } from "react-router-dom";
import { SiteLayout, PageHeader } from "@/components/site/Layout";
import teamImg from "@/assets/team.jpg";
import { Target, Heart, Award, Users } from "lucide-react";

const values = [
  { icon: Heart, t: "Confidentiality", d: "Your data and strategy stay protected — always." },
  { icon: Award, t: "Excellence", d: "Senior-led work with rigorous quality controls." },
  { icon: Target, t: "Accountability", d: "Clear deliverables, deadlines and ownership." },
  { icon: Users, t: "Partnership", d: "We grow when our clients grow — long-term thinking." },
];

const team = [
  { n: "Rohan Sharma", r: "Founder & Managing Partner", b: "Chartered Accountant with 15+ years across audit, tax and cross-border advisory." },
  { n: "Sara Khan", r: "Head of International Tax", b: "Specialist in UAE & KSA tax, VAT, ZATCA and transfer pricing." },
  { n: "David Patel", r: "Director, US Practice", b: "Licensed CPA leading IRS, federal and state tax engagements." },
];

export default function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="About Us" title="A trusted financial and legal partner — across four economies." subtitle="Arthavatta Consulting was founded to give growing businesses the back-office discipline of a Fortune 500 — at a fraction of the cost." />
      <section className="py-20">
        <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl text-navy">Our story</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">Founded by a small team of chartered accountants and legal professionals, Arthavatta started with one belief: SMEs and startups deserve world-class advisory without the overhead of a big firm. Today we serve 200+ clients across India, the UAE, KSA and USA — supporting them from incorporation to scale.</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">Our practice is deliberately senior-led. Every engagement is touched by a partner. Every deliverable reviewed for accuracy. Every client treated like our own business.</p>
          </div>
          <img src={teamImg} alt="Arthavatta leadership team" width={1400} height={800} loading="lazy" className="rounded-xl shadow-elegant" />
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-prose">
          <h2 className="text-3xl text-navy text-center">What we stand for</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} className="rounded-xl bg-card p-7 shadow-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-gold/15 text-gold"><v.icon className="h-5 w-5" /></div>
                <h3 className="mt-4 text-lg text-navy">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-prose">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl text-navy">Meet the experts</h2>
            <p className="mt-4 text-muted-foreground">A compact, senior team — that's the engine behind every Arthavatta engagement.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {team.map((m) => (
              <div key={m.n} className="rounded-xl border border-border bg-card p-7 text-center shadow-card">
                <div className="mx-auto h-20 w-20 rounded-full bg-navy text-navy-foreground flex items-center justify-center text-2xl font-bold">{m.n.split(" ").map(x => x[0]).join("")}</div>
                <div className="mt-5 text-lg font-bold text-navy">{m.n}</div>
                <div className="text-sm text-primary font-medium">{m.r}</div>
                <p className="mt-3 text-sm text-muted-foreground">{m.b}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/contact" className="inline-flex rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card">Work with us</Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
