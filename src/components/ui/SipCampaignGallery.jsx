import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ZoomIn, ArrowRight } from 'lucide-react';
import { SIP_CAMPAIGN_BANNERS } from '../../data/advisorData';
import ImageLightbox from './ImageLightbox';

export default function SipCampaignGallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SIP_CAMPAIGN_BANNERS.map((banner, idx) => (
          <motion.article
            key={banner.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-gold/60 hover:shadow-[0_18px_40px_-14px_rgba(11,25,44,0.16)]"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-50 focus:outline-none"
              aria-label={`Enlarge ${banner.title} poster`}
            >
              <img
                src={banner.image}
                alt={banner.alt}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-navy/90 px-3 py-1.5 text-xs font-semibold text-gold-light opacity-90 shadow-md backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn size={14} />
                <span>View Full Poster</span>
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
              <div>
                <span className="inline-block rounded-md bg-gold/15 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-widest text-gold">
                  {banner.eyebrow}
                </span>
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-navy">
                  {banner.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{banner.description}</p>
              </div>

              <Link
                to={banner.ctaTo}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy transition-colors group-hover:text-gold"
              >
                <span>{banner.ctaLabel}</span>
                <ArrowRight
                  size={15}
                  className="text-gold transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      <ImageLightbox
        items={SIP_CAMPAIGN_BANNERS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
