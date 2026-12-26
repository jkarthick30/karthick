import { ArrowDownRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEALER_PHONE,
  OFFER_TIERS,
  VEHICLES,
  type LanguageMode,
  type OfferTierId,
} from '../data/vehicles';

interface HeroProps {
  language: LanguageMode;
  activeTier: OfferTierId | 'all';
  heroPhotoUrl?: string;
  onSelectTier: (tierId: OfferTierId) => void;
}

export function Hero({ language, activeTier, heroPhotoUrl, onSelectTier }: HeroProps) {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello VST Motors, I am interested in Tata Motors commercial vehicles down payment offers. Please share details.'
  );

  return (
    <section id="top" className="bg-[#0B172A] text-white">
      {/* Main showroom hero: uploaded original photo or crisp architectural navy backdrop */}
      <div className="relative overflow-hidden">
        {heroPhotoUrl ? (
          <div className="absolute inset-0">
            <img
              src={heroPhotoUrl}
              alt="VST Motors Tata Motors Commercial Vehicles original showroom banner"
              className="w-full h-full object-cover object-center opacity-85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B172A]/95 via-[#0B172A]/80 to-[#0B172A]/35"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B172A]/90 via-transparent to-[#0B172A]/40"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_85%_25%,rgba(0,82,165,0.42),transparent_55%),linear-gradient(135deg,#0B172A_0%,#0F223D_60%,#0A1930_100%)]"
          />
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm text-sky-300 font-medium tracking-wide mb-4">
              {language === 'ta'
                ? 'அங்கீகரிக்கப்பட்ட டாடா மோட்டார்ஸ் வணிக வாகன டீலர்'
                : 'Authorized Tata Motors Commercial Vehicles Dealer'}
            </p>

            <h1 className="font-display font-bold text-white leading-[1.08] tracking-tight text-[clamp(2.25rem,4.2vw,3.75rem)]">
              {language === 'ta'
                ? 'VST Motors டாடா வணிக வாகனங்கள் — குறைந்த முன்பணத்தில்'
                : 'Tata Motors Commercial Vehicles at VST Motors'}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {language === 'ta'
                ? 'Ace Pro, Ace Gold+, Intra Gold பிக்கப், Yodha 4x2 / 4x4 மற்றும் Electric EV வாகனங்களுக்கு உடனடி கடன் வசதியுடன் சிறப்பு முன்பணம் சலுகைகள்.'
                : 'Drive home your next cargo truck or pickup with low down payments starting from ₹19,999. Fast finance approval across Ace Pro, Ace Gold+, Intra Gold, Yodha, and Electric EV models.'}
            </p>

            <p className="mt-3 text-sm sm:text-base font-medium text-amber-300">
              முன்பணம் தொகை வெறும் ₹19,999 முதல் · Call / WhatsApp {DEALER_PHONE}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B172A] focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp {DEALER_PHONE}</span>
              </a>

              <a
                href="#vehicles"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-medium text-white hover:text-sky-200 border border-white/30 hover:border-white/60 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{language === 'ta' ? 'வாகனங்களை காண்க' : `Browse All ${VEHICLES.length} Models`}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Down Payment Strip below hero */}
      <div id="offers" className="bg-white text-[#0B172A] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {OFFER_TIERS.map((tier) => {
              const isSelected = activeTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onSelectTier(tier.id)}
                  className={`group text-left py-6 px-4 sm:px-5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0052A5] ${
                    isSelected ? 'bg-sky-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#0052A5] tabular-nums">
                      {tier.downPaymentFormatted}
                    </span>
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                      {tier.modelsCount} {language === 'ta' ? 'மாடல்கள்' : 'models'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#0B172A] group-hover:text-[#0052A5] transition-colors">
                    {language === 'ta' ? tier.labelTa : tier.labelEn}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-snug">
                    {tier.tamilHeadline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
