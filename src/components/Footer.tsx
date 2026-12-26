import { MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEALER_PHONE,
  DEALER_PHONE_TEL,
  type LanguageMode,
} from '../data/vehicles';

interface FooterProps {
  language: LanguageMode;
}

export function Footer({ language }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B172A] text-slate-300 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div>
            <p className="font-display text-xl font-bold text-white tracking-tight">
              VST Motors
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {language === 'ta'
                ? 'அங்கீகரிக்கப்பட்ட டாடா மோட்டார்ஸ் வணிக வாகன டீலர்'
                : 'Authorized Tata Motors Commercial Vehicles Dealer'}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
            <a href="#offers" className="hover:text-white transition-colors">
              {language === 'ta' ? 'சலுகைகள்' : 'Offers'}
            </a>
            <a href="#vehicles" className="hover:text-white transition-colors">
              {language === 'ta' ? 'வாகனங்கள்' : 'Vehicles'}
            </a>
            <a href="#calculator" className="hover:text-white transition-colors">
              {language === 'ta' ? 'EMI கணக்கிடு' : 'EMI Calculator'}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {language === 'ta' ? 'தொடர்பு' : 'Contact'}
            </a>
          </nav>

          <div className="flex items-center gap-4 text-sm">
            <a
              href={DEALER_PHONE_TEL}
              className="inline-flex items-center gap-1.5 text-white hover:text-sky-300 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{DEALER_PHONE}</span>
            </a>
            <a
              href={buildWhatsAppUrl('Hello VST Motors, I need details about Tata Motors commercial vehicles.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {year} VST Motors. {language === 'ta' ? 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' : 'All rights reserved.'}</p>
          <p>
            {language === 'ta'
              ? '*முன்பண சலுகைகள் மற்றும் விலைகள் வங்கி ஒப்புதல் மற்றும் மாடல் தேர்வுக்கு உட்பட்டவை.'
              : '*Down payment schemes and indicative prices are subject to finance approval, variant, and applicable terms.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
