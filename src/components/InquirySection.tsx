import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEALER_PHONE,
  DEALER_PHONE_TEL,
  VEHICLES,
  type LanguageMode,
} from '../data/vehicles';

interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  city: string;
  vehicleName: string;
  submittedAt: string;
}

interface InquirySectionProps {
  language: LanguageMode;
  preselectedVehicleId: string;
}

const STORAGE_KEY = 'vst_motors_recent_inquiry';

export function InquirySection({ language, preselectedVehicleId }: InquirySectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [vehicleId, setVehicleId] = useState(preselectedVehicleId);
  const [error, setError] = useState('');
  const [latestInquiry, setLatestInquiry] = useState<SavedInquiry | null>(null);

  useEffect(() => {
    setVehicleId(preselectedVehicleId);
  }, [preselectedVehicleId]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as SavedInquiry;
        if (parsed && parsed.name && parsed.vehicleName) {
          setLatestInquiry(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\D/g, '');
    const trimmedCity = city.trim();

    if (trimmedName.length < 2) {
      setError(
        language === 'ta'
          ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.'
          : 'Please enter your full name.'
      );
      return;
    }

    if (cleanedPhone.length !== 10) {
      setError(
        language === 'ta'
          ? 'தயவுசெய்து சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.'
          : 'Please enter a valid 10-digit mobile number.'
      );
      return;
    }

    const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];
    setError('');

    const record: SavedInquiry = {
      id: `VST-${Date.now().toString().slice(-5)}`,
      name: trimmedName,
      phone: cleanedPhone,
      city: trimmedCity || 'Not specified',
      vehicleName: vehicle.name,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setLatestInquiry(record);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    setName('');
    setPhone('');
    setCity('');
  };

  const latestWhatsAppUrl = latestInquiry
    ? buildWhatsAppUrl(
        `Hello VST Motors, my inquiry ref is ${latestInquiry.id}.\nName: ${latestInquiry.name}\nMobile: ${latestInquiry.phone}\nCity: ${latestInquiry.city}\nVehicle: ${latestInquiry.vehicleName}\nPlease call me back with best down payment offer.`
      )
    : buildWhatsAppUrl('Hello VST Motors, I would like a callback regarding Tata Motors commercial vehicles.');

  return (
    <section id="contact" className="bg-[#F8FAFC] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0052A5]">
              {language === 'ta' ? 'நேரடி டீலர் தொடர்பு' : 'Direct Showroom Desk'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B172A] tracking-tight">
              {language === 'ta'
                ? 'உடனடி அழைப்பு அல்லது WhatsApp மூலம் முன்பதிவு செய்க'
                : 'Speak with VST Motors Directly'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {language === 'ta'
                ? 'டெஸ்ட் டிரைவ், எக்ஸ்சேஞ்ச் மதிப்பீடு மற்றும் குறைந்த முன்பண கடன் ஒப்புதலுக்கு உடனே எங்களை அழைக்கவும் அல்லது WhatsApp செய்தி அனுப்பவும்.'
                : 'Contact our commercial vehicles sales desk for on-road price quotes, old vehicle exchange evaluation, and same-day finance eligibility checks.'}
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {language === 'ta' ? 'அழைப்பு & WhatsApp எண்' : 'Sales Hotline & WhatsApp'}
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#0B172A] tabular-nums">
                  +91 {DEALER_PHONE}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={DEALER_PHONE_TEL}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'ta' ? 'இப்போது அழைக்க' : 'Call Now'}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello VST Motors, I would like details about Tata Motors commercial vehicles down payment offers.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'ta' ? 'WhatsApp செய்தி' : 'Chat on WhatsApp'}</span>
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-slate-600 pt-2">
                <Clock className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? 'திங்கள் – சனி: காலை 9:00 முதல் மாலை 7:30 வரை'
                    : 'Monday – Saturday: 9:00 AM to 7:30 PM'}
                </span>
              </div>
            </div>
          </div>

          {/* Validated callback form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#0B172A]">
              {language === 'ta' ? 'மீளழைப்பு கோரிக்கை (Request Callback)' : 'Request a Quick Callback'}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {language === 'ta'
                ? 'உங்கள் விவரங்களை உள்ளிட்டு WhatsApp வழியாக உடனே அனுப்பலாம்.'
                : 'Fill in your preferred model and contact number to prepare an instant WhatsApp quote request.'}
            </p>

            {latestInquiry && (
              <div
                role="status"
                className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold text-emerald-950">
                      {language === 'ta'
                        ? `கோரிக்கை தயாராக உள்ளது (${latestInquiry.id})`
                        : `Request Ready (${latestInquiry.id})`}
                    </p>
                    <p className="text-emerald-800 mt-0.5">
                      {latestInquiry.name} · {latestInquiry.vehicleName}
                    </p>
                  </div>
                </div>
                <a
                  href={latestWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'ta' ? 'WhatsApp-ல் அனுப்பு' : 'Send on WhatsApp'}</span>
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inq-name" className="block text-sm font-semibold text-[#0B172A] mb-1.5">
                    {language === 'ta' ? 'முழு பெயர் *' : 'Full Name *'}
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={language === 'ta' ? 'உங்கள் பெயர்' : 'Enter your name'}
                    className="w-full h-11 px-3.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-sm font-semibold text-[#0B172A] mb-1.5">
                    {language === 'ta' ? 'மொபைல் எண் *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit number"
                    className="w-full h-11 px-3.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="inq-vehicle" className="block text-sm font-semibold text-[#0B172A] mb-1.5">
                    {language === 'ta' ? 'தேவையான வாகனம்' : 'Vehicle Model'}
                  </label>
                  <select
                    id="inq-vehicle"
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    className="w-full h-11 px-3.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
                  >
                    {VEHICLES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.downPaymentFormatted})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="inq-city" className="block text-sm font-semibold text-[#0B172A] mb-1.5">
                    {language === 'ta' ? 'ஊர் / நகரம்' : 'City / Area'}
                  </label>
                  <input
                    id="inq-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={language === 'ta' ? 'எ.கா: சென்னை / கோவை / மதுரை' : 'e.g. Chennai, Coimbatore, Madurai'}
                    className="w-full h-11 px-3.5 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3 text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0052A5]"
              >
                {language === 'ta' ? 'கோரிக்கையை பதிவு செய்க' : 'Submit Quote Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
