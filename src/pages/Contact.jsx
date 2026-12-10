import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  CheckCircle2,
  Send,
  ShieldCheck,
  Navigation,
  ZoomIn,
  Download,
} from 'lucide-react';
import { ADVISOR_DATA, VISITING_CARD_ASSET } from '../data/advisorData';
import { PageBanner } from '../components/ui/SectionPrimitives';
import ImageLightbox from '../components/ui/ImageLightbox';

const INTEREST_OPTIONS = [
  'PMS',
  'AIF / GIFT City',
  'Mutual Funds & SIP',
  'Portfolio Review',
  'Other',
];

const HORIZON_OPTIONS = [
  '1 – 3 Years (Short-Term / Liquidity)',
  '3 – 5 Years (Medium-Term Goals)',
  '5 – 10 Years (Long-Term Wealth)',
  '10+ Years (Retirement / Legacy)',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    interest: INTEREST_OPTIONS[2],
    horizon: HORIZON_OPTIONS[2],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [cardPreviewIdx, setCardPreviewIdx] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const buildWhatsAppLink = () => {
    const text = [
      `Hello ${ADVISOR_DATA.advisorName} Sir,`,
      `Name: ${formData.name || 'Prospective Client'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      formData.email ? `Email: ${formData.email}` : null,
      `Investment Interest: ${formData.interest}`,
      `Investment Horizon: ${formData.horizon}`,
      formData.message ? `Message: ${formData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `${ADVISOR_DATA.whatsappBaseHref}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedDigits = formData.phone.replace(/\D/g, '');
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        eyebrow="Contact & Advisory Desk"
        title="Connect With Our Kestopur, Kolkata Office"
        description="Schedule an in-person consultation at Rabindrapally, Kestopur or reach out directly via phone, email, or WhatsApp for Mutual Funds, PMS, AIF & GIFT City advisory."
      />

      {/* Top Two-Column Desk Details & Interactive Consultation Form */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-9 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Column: Advisory Desk Details */}
          <div className="rounded-xl border border-slate-200 border-t-4 border-t-gold bg-white p-7 shadow-sm sm:p-8">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
              Advisory Desk Details
            </span>
            <h2 className="mt-2 mb-5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
              {ADVISOR_DATA.fullTitle}
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <Phone size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Clickable Phone &amp; WhatsApp
                  </div>
                  <a
                    href={ADVISOR_DATA.phoneHref}
                    className="tabular-nums text-lg font-bold text-navy hover:text-gold hover:underline"
                  >
                    {ADVISOR_DATA.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Clickable Email
                  </div>
                  <a
                    href={ADVISOR_DATA.emailHref}
                    className="break-all text-sm font-semibold text-navy hover:text-gold hover:underline"
                  >
                    {ADVISOR_DATA.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Full Office Address
                  </div>
                  <div className="text-sm font-semibold leading-relaxed text-navy">
                    {ADVISOR_DATA.address.full}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office Hours
                  </div>
                  <div className="text-sm text-slate-600">
                    Monday – Saturday: 10:00 AM – 7:00 PM IST (Prior appointment recommended)
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Credentials
                  </div>
                  <div className="text-sm text-slate-600">
                    AMFI Registered MFD ({ADVISOR_DATA.arnNumber} • NISM) • Udyam:{' '}
                    {ADVISOR_DATA.udyamNumber}
                  </div>
                </div>
              </div>
            </div>

            {/* Social & Navigation Links */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                Social &amp; Navigation Links
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={ADVISOR_DATA.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-background-light px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-100"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#1877F2" aria-hidden="true">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                  </svg>
                  <span>Facebook Profile</span>
                  <ExternalLink size={14} />
                </a>
                <a
                  href={ADVISOR_DATA.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-gold-light transition-colors hover:bg-navy-mid"
                >
                  <Navigation size={15} />
                  <span>Direct Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            {/* Official Digital Visiting Card */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Official Digital Visiting Card
                </span>
                <a
                  href={VISITING_CARD_ASSET.image}
                  download={VISITING_CARD_ASSET.downloadName}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy transition-colors hover:text-gold"
                >
                  <Download size={13} className="text-gold" />
                  <span>Save Card</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setCardPreviewIdx(0)}
                aria-label="Inspect Aniruddha Das Official Visiting Card"
                className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:border-gold/70 hover:shadow-md focus:outline-none"
              >
                <img
                  src={VISITING_CARD_ASSET.image}
                  alt={VISITING_CARD_ASSET.alt}
                  loading="lazy"
                  className="aspect-[1066/618] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-lg border border-gold/40 bg-navy/90 px-2.5 py-1 text-[0.7rem] font-semibold text-gold-light shadow-md">
                  <ZoomIn size={13} />
                  <span>Zoom Card</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
              Interactive Consultation Form
            </span>
            <h2 className="mt-2 mb-2.5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
              Request a Confidential Consultation
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-600">
              Share your investment objective and preferred time horizon below. All inquiries are
              kept strictly confidential.
            </p>

            {submitted ? (
              <div className="rounded-xl border border-teal-700/30 bg-teal-700/10 p-6">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <CheckCircle2 size={22} className="text-teal-700" />
                  <h3 className="font-serif text-xl font-semibold text-teal-800">
                    Consultation Request Ready
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-700">
                  Thank you, <strong>{formData.name}</strong>. Your inquiry for{' '}
                  <strong>{formData.interest}</strong> ({formData.horizon}) is ready. Click below
                  to transmit it directly via WhatsApp to {ADVISOR_DATA.advisorName}, or call{' '}
                  <a href={ADVISOR_DATA.phoneHref} className="font-bold underline">
                    {ADVISOR_DATA.phoneDisplay}
                  </a>
                  .
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                  >
                    <span>Send Directly via WhatsApp</span>
                    <ExternalLink size={15} />
                  </a>
                  <button
                    type="button"
                    className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy hover:border-navy hover:bg-slate-100"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        interest: INTEREST_OPTIONS[2],
                        horizon: HORIZON_OPTIONS[2],
                        message: '',
                      });
                    }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-4 flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-navy">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g., Suman Bar"
                    className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-phone" className="text-sm font-semibold text-navy">
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-sm font-semibold text-navy">
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-interest" className="text-sm font-semibold text-navy">
                      Investment Interest
                    </label>
                    <select
                      id="contact-interest"
                      name="interest"
                      className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      value={formData.interest}
                      onChange={handleChange}
                    >
                      {INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-horizon" className="text-sm font-semibold text-navy">
                      Approximate Investment Horizon
                    </label>
                    <select
                      id="contact-horizon"
                      name="horizon"
                      className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                      value={formData.horizon}
                      onChange={handleChange}
                    >
                      {HORIZON_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-4 flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-sm font-semibold text-navy">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Share your financial goals, preferred call timing, or specific questions..."
                    className="w-full rounded-lg border border-slate-300 bg-background-light px-3.5 py-2.5 text-sm text-navy transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 focus:outline-none"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="mb-4 text-sm font-semibold text-red-700">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-navy-mid"
                  >
                    <Send size={16} />
                    <span>Submit Inquiry</span>
                  </button>
                  <a
                    href={buildWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-gold to-[#B08A1E] px-5 py-3 text-sm font-semibold text-navy-deep transition-all hover:from-gold-light hover:to-gold"
                  >
                    <span>Send via WhatsApp</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width Interactive Google Map Section with Kestopur Rabindrapally Card Overlay */}
      <section className="border-t border-slate-200 bg-slate-100/80 py-14 lg:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-gold before:inline-block before:h-[1.5px] before:w-6 before:bg-gold">
                Location Map
              </span>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                Visit Our Kestopur Rabindrapally Advisory Desk
              </h2>
            </div>
            <span className="tabular-nums text-xs font-semibold text-slate-500">
              Coordinates: {ADVISOR_DATA.coordinates.lat}, {ADVISOR_DATA.coordinates.lng}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-lg">
            <div className="relative z-0 h-[380px] w-full sm:h-[430px]">
              <iframe
                title="Aniruddha Das Advisory Office Map - Kestopur Rabindrapally, Kolkata"
                src={ADVISOR_DATA.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Custom Styled Card Overlay pointing to Kestopur Rabindrapally */}
            <div className="relative z-10 border-t border-gold/30 bg-navy p-5 text-white md:absolute md:bottom-5 md:left-5 md:max-w-sm md:rounded-xl md:border md:shadow-2xl">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-light">
                <MapPin size={14} />
                <span>Kestopur Rabindrapally</span>
              </div>
              <div className="font-serif text-lg font-semibold text-white">
                {ADVISOR_DATA.brandName} • Advisory Office
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-200/80">
                {ADVISOR_DATA.address.full}
              </p>
              <a
                href={ADVISOR_DATA.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-xs font-bold text-navy-deep transition-colors hover:bg-gold-light"
              >
                <Navigation size={13} />
                <span>Open Directions in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        items={[VISITING_CARD_ASSET]}
        activeIndex={cardPreviewIdx}
        onClose={() => setCardPreviewIdx(null)}
        onChangeIndex={setCardPreviewIdx}
      />
    </div>
  );
}
