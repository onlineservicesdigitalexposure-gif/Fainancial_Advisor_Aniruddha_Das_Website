import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, Award } from 'lucide-react';
import { ADVISOR_DATA } from '../../data/advisorData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-gold bg-navy-deep text-slate-200/80">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 pt-12 pb-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.45fr_0.85fr_0.95fr_1.3fr] lg:pt-16 lg:pb-12">
        <div>
          <div className="mb-4 inline-flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border-[1.5px] border-gold bg-gradient-to-br from-navy to-navy-mid font-serif text-xl font-bold text-gold-light"
            >
              AD
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-[1.32rem] font-bold leading-tight text-white">
                {ADVISOR_DATA.brandName}
              </span>
              <span className="mt-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-gold-light">
                {ADVISOR_DATA.subtitle}
              </span>
            </span>
          </div>

          <p className="mb-2 font-serif text-base italic text-gold-light">
            “{ADVISOR_DATA.tagline}”
          </p>
          <p className="mb-5 max-w-[36ch] text-sm leading-relaxed text-slate-200/70">
            {ADVISOR_DATA.secondaryTagline}. Providing disciplined wealth distribution in Kolkata
            since {ADVISOR_DATA.establishedYear}.
          </p>

          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 text-xs font-semibold text-gold-light">
              <ShieldCheck size={14} />
              {ADVISOR_DATA.arnNumber} • NISM
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 text-xs font-semibold text-gold-light">
              <Award size={14} />
              MSME: {ADVISOR_DATA.udyamNumber}
            </span>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li><Link to="/" className="transition-colors hover:text-gold-light">Home</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-gold-light">About &amp; Legacy</Link></li>
            <li><Link to="/services" className="transition-colors hover:text-gold-light">Investment Solutions</Link></li>
            <li><Link to="/calculators" className="transition-colors hover:text-gold-light">Financial Calculators</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-gold-light">Contact Advisory Desk</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
            Product Categories
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li><Link to="/services#mutual-funds" className="transition-colors hover:text-gold-light">Mutual Funds &amp; SIPs</Link></li>
            <li><Link to="/services#pms" className="transition-colors hover:text-gold-light">Portfolio Management (PMS)</Link></li>
            <li><Link to="/services#aif-gift" className="transition-colors hover:text-gold-light">AIF &amp; GIFT City Funds</Link></li>
            <li><Link to="/services#other-wealth" className="transition-colors hover:text-gold-light">Bonds, FDs &amp; Protection</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
            Kestopur Office
          </h4>
          <div className="mb-3 flex items-start gap-2.5 text-sm leading-relaxed">
            <MapPin size={16} className="mt-1 shrink-0 text-gold" />
            <a
              href={ADVISOR_DATA.googleMapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light hover:underline"
            >
              {ADVISOR_DATA.address.full}
            </a>
          </div>
          <div className="mb-3 flex items-center gap-2.5 text-sm">
            <Phone size={16} className="shrink-0 text-gold" />
            <a href={ADVISOR_DATA.phoneHref} className="tabular-nums hover:text-gold-light hover:underline">
              {ADVISOR_DATA.phoneDisplay}
            </a>
          </div>
          <div className="mb-3.5 flex items-center gap-2.5 text-sm">
            <Mail size={16} className="shrink-0 text-gold" />
            <a href={ADVISOR_DATA.emailHref} className="break-all hover:text-gold-light hover:underline">
              {ADVISOR_DATA.email}
            </a>
          </div>
          <div>
            <a
              href={ADVISOR_DATA.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-white/5 px-3 py-1.5 text-xs font-semibold text-gold-light transition-colors hover:border-gold hover:bg-gold/15"
              aria-label="Visit Aniruddha Das on Facebook"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
              </svg>
              <span>Follow on Facebook</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mandatory Persistent Regulatory Disclaimer */}
      <div className="border-t border-white/10 bg-[#040B14] py-6 pb-9">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 pr-20 sm:px-6 sm:pr-24">
          <p className="text-sm font-semibold text-background-light">
            {ADVISOR_DATA.regulatoryDisclaimer}
          </p>
          <p className="text-xs leading-relaxed text-slate-200/60">
            {ADVISOR_DATA.extendedComplianceNote}
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 pt-3.5 text-xs text-slate-200/50">
            <span>
              © {CURRENT_YEAR} {ADVISOR_DATA.fullTitle}. Established {ADVISOR_DATA.establishedYear}.
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Udyam Reg: {ADVISOR_DATA.udyamNumber}</span>
              <span className="hidden text-white/20 sm:inline" aria-hidden="true">•</span>
              <span>
                Design &amp; Developed by{' '}
                <a
                  href="https://www.teamdeoskolkata.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-gold-light/85 transition-colors hover:text-gold-light hover:underline"
                >
                  Digital Exposure Online Services
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
