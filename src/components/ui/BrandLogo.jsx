import { useId } from 'react';
import { ADVISOR_DATA } from '../../data/advisorData';

const SIZE_MAP = {
  sm: {
    box: 'h-9 w-9 sm:h-10 sm:w-10',
    title: 'text-[1.1rem] sm:text-[1.18rem]',
    sub: 'text-[0.6rem] sm:text-[0.65rem]',
  },
  md: {
    box: 'h-10 w-10 sm:h-[46px] sm:w-[46px]',
    title: 'text-[1.16rem] sm:text-[1.32rem]',
    sub: 'text-[0.62rem] sm:text-[0.68rem]',
  },
  lg: {
    box: 'h-12 w-12 sm:h-14 sm:w-14',
    title: 'text-[1.35rem] sm:text-[1.55rem]',
    sub: 'text-[0.68rem] sm:text-[0.74rem]',
  },
};

export function BrandMark({ className = 'h-[46px] w-[46px]' }) {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `${uid}-bg`;
  const goldGradId = `${uid}-gold`;
  const sparkGradId = `${uid}-spark`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgGradId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#132743" />
          <stop offset="55%" stopColor="#0B192C" />
          <stop offset="100%" stopColor="#060E1A" />
        </linearGradient>
        <linearGradient id={goldGradId} x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DC86" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A67E14" />
        </linearGradient>
        <linearGradient id={sparkGradId} x1="28" y1="9" x2="36" y2="17" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B8" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Architectural Shield Squircle */}
      <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#${bgGradId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="13.25"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.5"
      />
      <rect
        x="6.25"
        y="6.25"
        width="51.5"
        height="51.5"
        rx="10"
        stroke={`url(#${goldGradId})`}
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />

      {/* Prosperity North Star Crest */}
      <path
        d="M32 9.5L33.6 12.6L36.7 14.2L33.6 15.8L32 18.9L30.4 15.8L27.3 14.2L30.4 12.6L32 9.5Z"
        fill={`url(#${sparkGradId})`}
      />

      {/* Bespoke Geometric "A" Pillar */}
      <path
        d="M13.5 44.5L21.9 21.5L30.3 44.5"
        stroke={`url(#${goldGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ascending Compounding Crossbar */}
      <path
        d="M16.2 37.8L28.6 34.4"
        stroke={`url(#${sparkGradId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Bespoke Classical "D" Arch */}
      <path
        d="M35.2 21.5V44.5H40.6C47.2 44.5 50.8 39.8 50.8 33C50.8 26.2 47.2 21.5 40.6 21.5H35.2Z"
        stroke={`url(#${goldGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Horizon Wealth Cradle */}
      <path
        d="M17 49.5C22 51.8 42 51.8 47 49.5"
        stroke={`url(#${goldGradId})`}
        strokeOpacity="0.75"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function BrandLogo({
  variant = 'light',
  size = 'md',
  showWordmark = true,
  className = '',
}) {
  const scale = SIZE_MAP[size] || SIZE_MAP.md;
  const isDarkSurface = variant === 'dark';

  return (
    <span className={`inline-flex items-center gap-3.5 ${className}`}>
      <BrandMark
        className={`${scale.box} shrink-0 drop-shadow-[0_6px_14px_rgba(11,25,44,0.22)] transition-transform duration-200 group-hover:scale-[1.03]`}
      />

      {showWordmark && (
        <span className="flex flex-col">
          <span
            className={`font-serif ${scale.title} font-bold leading-tight tracking-tight ${
              isDarkSurface ? 'text-white' : 'text-navy'
            }`}
          >
            {ADVISOR_DATA.brandName}
          </span>
          <span className="mt-0.5 flex items-center gap-1.5">
            <span
              className={`${scale.sub} font-semibold uppercase tracking-[0.09em] ${
                isDarkSurface ? 'text-gold-light' : 'text-slate-600'
              }`}
            >
              {ADVISOR_DATA.subtitle}
            </span>
          </span>
        </span>
      )}
    </span>
  );
}
