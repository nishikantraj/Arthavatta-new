import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-hero-gradient text-white">
      <div className="container-prose py-20 md:py-28">
        {eyebrow && <div className="text-xs uppercase tracking-[0.2em] text-gold mb-3 fade-up">{eyebrow}</div>}
        <h1 className="text-4xl md:text-5xl font-bold max-w-3xl fade-up">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-white/80 max-w-2xl fade-up">{subtitle}</p>}
      </div>
    </section>
  );
}
