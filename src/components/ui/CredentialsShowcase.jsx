import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, ZoomIn, ArrowRight } from 'lucide-react';
import { CREDENTIAL_DOCUMENTS, RECOGNITION_AWARDS } from '../../data/advisorData';
import ImageLightbox from './ImageLightbox';

const ALL_CREDENTIALS = [...CREDENTIAL_DOCUMENTS, ...RECOGNITION_AWARDS];

export default function CredentialsShowcase({ variant = 'about' }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <div>
      {/* Row 1: Official Regulatory Documents (3:2 Landscape) */}
      <div className="mb-10">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
          <ShieldCheck size={16} className="text-gold" />
          <span>AMFI &amp; NISM Regulatory Registrations</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CREDENTIAL_DOCUMENTS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-gold/60 hover:shadow-[0_16px_36px_-12px_rgba(11,25,44,0.14)]"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative aspect-[3/2] w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-50 focus:outline-none"
                aria-label={`Inspect ${doc.title}`}
              >
                <img
                  src={doc.image}
                  alt={doc.alt}
                  loading="lazy"
                  className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-navy/90 px-3 py-1.5 text-xs font-semibold text-gold-light opacity-90 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn size={14} />
                  <span>Inspect Certificate</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <span className="inline-block rounded-md bg-gold/15 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-gold">
                    {doc.badge}
                  </span>
                  <h3 className="mt-2.5 font-serif text-xl font-semibold text-navy">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">{doc.subtitle}</p>
                  {variant === 'about' && (
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {doc.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Row 2: Industry Recognition & Awards (4:5 Studio Frame) */}
      <div>
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-navy">
          <Award size={16} className="text-gold" />
          <span>Industry Honors &amp; Recognition</span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {RECOGNITION_AWARDS.map((award, idx) => {
            const globalIndex = CREDENTIAL_DOCUMENTS.length + idx;
            return (
              <motion.article
                key={award.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-gold/60 hover:shadow-[0_16px_36px_-12px_rgba(11,25,44,0.14)] sm:flex-row"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(globalIndex)}
                  className="relative aspect-[4/5] w-full shrink-0 cursor-pointer overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-100 to-slate-200/70 focus:outline-none sm:w-52 sm:border-r sm:border-b-0"
                  aria-label={`Inspect ${award.title}`}
                >
                  <img
                    src={award.image}
                    alt={award.alt}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-gold/40 bg-navy/90 px-2.5 py-1 text-[0.7rem] font-semibold text-gold-light shadow-md">
                    <ZoomIn size={13} />
                    <span>View</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="inline-block rounded-md bg-gold/15 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-gold">
                      {award.badge}
                    </span>
                    <h3 className="mt-2.5 font-serif text-xl font-semibold text-navy">
                      {award.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500">{award.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {award.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(globalIndex)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-gold"
                  >
                    <ZoomIn size={14} className="text-gold" />
                    <span>Enlarge Award Photo</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {variant === 'home' && (
        <div className="mt-8 flex justify-center sm:justify-start">
          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-3 text-sm font-semibold text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-navy hover:text-gold-light"
          >
            <span>Explore Full Advisory Legacy &amp; Registration Dossier</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <ImageLightbox
        items={ALL_CREDENTIALS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
