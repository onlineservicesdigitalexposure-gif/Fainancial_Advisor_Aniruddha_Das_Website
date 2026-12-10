import { motion } from 'framer-motion';
import { ADVISOR_DATA } from '../../data/advisorData';

export default function FloatingContactBar() {
  return (
    <div
      className="fixed right-4 bottom-4 z-[60] flex flex-col gap-3 sm:right-5 sm:bottom-5"
      aria-label="Global Floating Contact Bar"
    >
      {/* Official Phone Call SVG Icon Button */}
      <motion.a
        href={ADVISOR_DATA.phoneHref}
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-navy text-gold-light shadow-[0_10px_24px_rgba(11,25,44,0.3)] sm:h-[52px] sm:w-[52px]"
        aria-label={`Call ${ADVISOR_DATA.brandName} at ${ADVISOR_DATA.phoneDisplay}`}
        title={`Call ${ADVISOR_DATA.phoneDisplay}`}
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="pointer-events-none absolute right-[62px] hidden translate-x-1.5 whitespace-nowrap rounded-md border border-gold/40 bg-navy-deep px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          Call {ADVISOR_DATA.phoneDisplay}
        </span>
      </motion.a>

      {/* Official WhatsApp SVG Icon Button with subtle pulse */}
      <motion.a
        href={ADVISOR_DATA.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_10px_24px_rgba(11,25,44,0.3)] sm:h-[52px] sm:w-[52px]"
        aria-label={`Chat on WhatsApp with ${ADVISOR_DATA.brandName}`}
        title="Chat on WhatsApp"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.24, 1], opacity: [0.45, 0, 0.45] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
        />
        <svg
          viewBox="0 0 32 32"
          width="24"
          height="24"
          fill="currentColor"
          className="relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.35.614 4.644 1.78 6.665L2.667 29.333l6.835-1.792A13.277 13.277 0 0 0 16.004 29.33c7.363 0 13.33-5.969 13.33-13.332 0-7.363-5.967-13.331-13.33-13.331zm7.768 18.887c-.326.917-1.908 1.755-2.648 1.86-.683.098-1.547.14-2.495-.162-.575-.183-1.312-.426-2.256-.834-3.968-1.713-6.56-5.714-6.758-5.978-.198-.263-1.613-2.147-1.613-4.095 0-1.947 1.02-2.905 1.383-3.3.362-.396.791-.495 1.054-.495.264 0 .528.003.758.014.243.012.569-.093.89.68.327.79 1.12 2.732 1.219 2.93.099.197.165.428.033.69-.132.264-.198.429-.396.66-.198.23-.416.515-.594.692-.198.198-.404.413-.173.81.23.396 1.024 1.69 2.2 2.739 1.511 1.347 2.784 1.765 3.18 1.963.396.197.627.165.858-.099.23-.263.99-1.154 1.253-1.55.264-.395.528-.33.89-.197.363.132 2.307 1.088 2.703 1.286.396.198.66.297.759.462.098.165.098.956-.228 1.874z" />
        </svg>
        <span className="pointer-events-none absolute right-[62px] hidden translate-x-1.5 whitespace-nowrap rounded-md border border-gold/40 bg-navy-deep px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          WhatsApp Consultation
        </span>
      </motion.a>
    </div>
  );
}
