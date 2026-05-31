import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground mt-20">
      <div className="container-prose py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gold text-gold-foreground font-bold">A</div>
            <div>
              <div className="font-bold">ARTHAVATTA</div>
              <div className="text-[10px] uppercase tracking-widest text-white/60">Consulting</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            IT Business Centre & ITeS provider delivering Finance, Taxation, Compliance and Paralegal expertise across India, UAE, KSA and USA.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-gold">Company</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/global-reach" className="hover:text-white">Global Reach</Link></li>
            <li><Link to="/case-studies" className="hover:text-white">Case Studies</Link></li>
            <li><Link to="/blog" className="hover:text-white">Resources</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-gold">Services</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li><Link to="/services" className="hover:text-white">Finance & Accounting</Link></li>
            <li><Link to="/services" className="hover:text-white">Taxation</Link></li>
            <li><Link to="/services" className="hover:text-white">Corporate Compliance</Link></li>
            <li><Link to="/services" className="hover:text-white">Paralegal Services</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3 text-gold">Get in touch</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex gap-3"><Mail className="h-4 w-4 text-gold mt-0.5 shrink-0" /><a href="mailto:support@arthavattaconsulting.com" className="hover:underline  hover:text-gold transition-colors">support@arthavattaconsulting.com</a></li>
              <li className="flex gap-3"><Mail className="h-4 w-4 text-gold mt-0.5 shrink-0" /><a href="mailto:arthavattaconsulting@gmail.com" className="hover:underline hover:text-gold transition-colors">arthavattaconsulting@gmail.com</a></li>
              <li className="flex gap-3"><Phone className="h-4 w-4 text-gold mt-0.5 shrink-0" /><a href="tel:+919711197696" className="hover:underline hover:text-gold transition-colors">+91 97111 97696</a></li>
              <li className="flex gap-3"><Phone className="h-4 w-4 text-gold mt-0.5 shrink-0" /><a href="tel:+919508859103" className="hover:underline hover:text-gold transition-colors">+91 95088 59103</a></li>
              <li className="flex gap-3 items-start"><MapPin className="h-4 w-4 text-gold mt-0.5 shrink-0" /><span>Muzaffarpur	Nagar	Nigam,	MS-015-0238,	Ground	Floor,	Pankhatoli, Ward	No.	25,	Aamgola	Road,	Near	Surkhi	Mill/Little	Champ	Kids School,	Muzaffarpur,	Bihar	(BR-10)	842002,	IN</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-prose py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div>© {new Date().getFullYear()} Arthavatta Consulting. All rights reserved.</div>
          <div className="flex gap-5">
            <span>Privacy</span><span>Terms</span><span>Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
