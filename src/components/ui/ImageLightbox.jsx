import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

export default function ImageLightbox({
  items = [],
  activeIndex = null,
  onClose,
  onChangeIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep/90 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-gold/40 bg-navy shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-navy-deep/75 px-5 py-4">
              <div>
                {(currentItem.badge || currentItem.eyebrow) && (
                  <span className="inline-block text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold-light">
                    {currentItem.badge || currentItem.eyebrow}
                  </span>
                )}
                <h3 className="mt-0.5 font-serif text-lg font-semibold text-white sm:text-xl">
                  {currentItem.title}
                </h3>
                {currentItem.subtitle && (
                  <p className="mt-0.5 text-xs text-slate-300/80">{currentItem.subtitle}</p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {currentItem.downloadName && (
                  <a
                    href={currentItem.image}
                    download={currentItem.downloadName}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-gold/15 px-3 py-2 text-xs font-semibold text-gold-light transition-colors hover:bg-gold hover:text-navy-deep"
                  >
                    <Download size={14} />
                    <span className="hidden sm:inline">Save Image</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-gold hover:bg-gold/20"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#050C17] p-4 sm:p-6">
              {hasMultiple && (
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                  aria-label="Previous image"
                  className="absolute left-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/40 bg-navy/85 text-gold-light shadow-lg transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              <img
                src={currentItem.image}
                alt={currentItem.alt || currentItem.title}
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-xl"
              />

              {hasMultiple && (
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="absolute right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/40 bg-navy/85 text-gold-light shadow-lg transition-colors hover:bg-gold hover:text-navy-deep"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Footer Caption */}
            {currentItem.description && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-navy-deep/75 px-5 py-3 text-xs leading-relaxed text-slate-200/85">
                <p className="max-w-[75ch]">{currentItem.description}</p>
                {hasMultiple && (
                  <span className="tabular-nums font-semibold text-gold-light">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
