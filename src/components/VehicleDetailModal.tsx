import { useEffect, useRef } from 'react';
import { Calculator, ImagePlus, MessageCircle, Phone, Trash2, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DEALER_PHONE,
  DEALER_PHONE_TEL,
  formatINR,
  type LanguageMode,
  type Vehicle,
} from '../data/vehicles';
import { VehicleVisual } from './VehicleVisual';

interface VehicleDetailModalProps {
  vehicle: Vehicle | null;
  language: LanguageMode;
  originalPhotoUrl?: string;
  onClose: () => void;
  onOpenCalculator: (vehicleId: string) => void;
  onUploadPhoto: (slotId: string, file: File) => Promise<boolean>;
  onRemovePhoto: (slotId: string) => void;
}

export function VehicleDetailModal({
  vehicle,
  language,
  originalPhotoUrl,
  onClose,
  onOpenCalculator,
  onUploadPhoto,
  onRemovePhoto,
}: VehicleDetailModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!vehicle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const whatsAppHref = buildWhatsAppUrl(
    `Hello VST Motors, I want to book / get full on-road price for ${vehicle.name} in ${vehicle.colorName} color (${vehicle.tamilOfferText}). Please call me back.`
  );

  const highlights = language === 'ta' ? vehicle.highlightsTa : vehicle.highlightsEn;

  const handleFileChange = async (fileList: FileList | null) => {
    if (!fileList || !fileList[0]) return;
    await onUploadPhoto(vehicle.id, fileList[0]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B172A]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="absolute top-4 right-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/90 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left visual + upload original photo action */}
          <div className="flex flex-col bg-slate-100">
            <div className="flex-1 min-h-[260px]">
              <VehicleVisual
                vehicle={vehicle}
                originalPhotoUrl={originalPhotoUrl}
                variant="modal"
              />
            </div>

            <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-600">
                {originalPhotoUrl
                  ? 'Showing your uploaded original photo'
                  : 'Upload original Tata brochure / showroom photo'}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileChange(e.target.files)}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0052A5] hover:bg-sky-50 rounded-md transition-colors whitespace-nowrap"
                >
                  <ImagePlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{originalPhotoUrl ? 'Replace' : 'Add Photo'}</span>
                </button>
                {originalPhotoUrl && (
                  <button
                    type="button"
                    onClick={() => onRemovePhoto(vehicle.id)}
                    aria-label="Remove uploaded photo"
                    className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right contiguous info & booking module */}
          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-slate-500">
              <span>{vehicle.series}</span>
              <span aria-hidden="true">·</span>
              <span>{vehicle.fuelType}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full border border-slate-300 shrink-0"
                  style={{ backgroundColor: vehicle.colorHex }}
                />
                <span>{vehicle.colorName}</span>
              </span>
            </div>

            <h2
              id="vehicle-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#0B172A] tracking-tight"
            >
              {vehicle.name}
            </h2>

            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {language === 'ta' ? vehicle.bestForTa : vehicle.bestForEn}
            </p>

            {/* Offer box */}
            <div className="mt-5 p-4 rounded-xl bg-sky-50 border border-sky-100">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-sky-900">
                  {language === 'ta' ? 'சிறப்பு முன்பணம் சலுகை' : 'Special Down Payment Offer'}
                </span>
                <span className="font-mono text-2xl font-bold text-[#0052A5] tabular-nums">
                  {vehicle.downPaymentFormatted}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#0B172A]">
                {vehicle.tamilOfferText}
              </p>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                {language === 'ta'
                  ? `தோராய விலை: ${formatINR(vehicle.indicativePrice)} (கணக்கீட்டிற்கு மட்டும்)`
                  : `Indicative estimate: ${formatINR(vehicle.indicativePrice)} · Confirm exact on-road price with dealer`}
              </p>
            </div>

            {/* Key highlights */}
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              {highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0052A5] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            {/* Full specs grid */}
            <dl className="mt-5 pt-5 border-t border-slate-200 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
              {vehicle.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-slate-500">{spec.label}</dt>
                  <dd className="font-semibold text-[#0B172A] tabular-nums mt-0.5">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Primary actions */}
            <div className="mt-7 space-y-2.5">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? `WhatsApp-ல் முன்பதிவு செய்க (${DEALER_PHONE})`
                    : `Book on WhatsApp (${DEALER_PHONE})`}
                </span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={DEALER_PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'ta' ? 'அழைக்க' : 'Call Now'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenCalculator(vehicle.id)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
                >
                  <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{language === 'ta' ? 'EMI கணக்கிடு' : 'Estimate EMI'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
