import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ADVISOR_DATA } from '../../data/advisorData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/calculators', label: 'Calculators' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'border-gold/40 bg-white/90 shadow-[0_8px_28px_rgba(11,25,44,0.08)]'
          : 'border-slate-200/80 bg-white/80'
      }`}
    >
      {/* Top Compliance & Longevity Strip */}
      <div className="border-b border-gold/25 bg-navy text-xs font-medium tracking-wide text-slate-100/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 px-4 py-1.5 sm:px-6">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-gold-light" />
            <span>AMFI Registered (ARN {ADVISOR_DATA.arnAllottedYear} • NISM)</span>
          </span>
          <span className="text-gold/70" aria-hidden="true">•</span>
          <span>Est. {ADVISOR_DATA.establishedYear}</span>
          <span className="hidden text-gold/70 sm:inline" aria-hidden="true">•</span>
          <span className="hidden sm:inline">Udyam: {ADVISOR_DATA.udyamNumber}</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-3.5"
          aria-label="Aniruddha Das Financial Advisor Home"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border-[1.5px] border-gold bg-gradient-to-br from-navy to-navy-mid font-serif text-xl font-bold tracking-wider text-gold-light shadow-[0_4px_12px_rgba(11,25,44,0.16)]"
          >
            AD
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-[1.32rem] font-bold leading-tight text-navy">
              {ADVISOR_DATA.brandName}
            </span>
            <span className="mt-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.09em] text-slate-500">
              {ADVISOR_DATA.subtitle}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-gold/12 text-navy after:absolute after:right-3.5 after:bottom-1 after:left-3.5 after:h-0.5 after:rounded-full after:bg-gold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-4 py-2.5 text-[0.85rem] font-semibold text-navy-deep shadow-[0_10px_24px_-10px_rgba(197,155,39,0.5)] transition-all hover:-translate-y-0.5 hover:from-gold-light hover:to-gold lg:inline-flex"
          >
            <span>Book Consultation</span>
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-slate-200 bg-slate-100 text-navy lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Smooth Framer Motion Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-1.5 px-4 pt-3 pb-5 sm:px-6">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-[0.95rem] font-semibold ${
                      isActive ? 'bg-gold/15 text-navy' : 'text-slate-600 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-4 py-3 text-sm font-semibold text-navy-deep"
              >
                <span>Book Consultation</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
