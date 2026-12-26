import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  type LanguageMode,
  type Vehicle,
} from '../data/vehicles';
import { VehicleVisual } from './VehicleVisual';

interface VehicleCardProps {
  vehicle: Vehicle;
  language: LanguageMode;
  originalPhotoUrl?: string;
  onViewDetails: (vehicle: Vehicle) => void;
}

export function VehicleCard({
  vehicle,
  language,
  originalPhotoUrl,
  onViewDetails,
}: VehicleCardProps) {
  const whatsAppHref = buildWhatsAppUrl(
    `Hello VST Motors, I would like a quote for ${vehicle.name} in ${vehicle.colorName} color (${vehicle.tamilOfferText} / Down Payment ${vehicle.downPaymentFormatted}).`
  );

  return (
    <article className="group bg-white rounded-xl border border-slate-200 hover:border-slate-300 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Uniform 4:3 visual area: original photo when uploaded, or exact paint finish card */}
      <button
        type="button"
        onClick={() => onViewDetails(vehicle)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0052A5]"
      >
        <VehicleVisual
          vehicle={vehicle}
          originalPhotoUrl={originalPhotoUrl}
          className="transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Zero-pill quiet inline metadata with color indicator */}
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

        <h3 className="mt-1 font-display text-lg font-bold text-[#0B172A] leading-snug">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="text-left hover:text-[#0052A5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] rounded"
          >
            {vehicle.name}
          </button>
        </h3>

        {/* Exact down payment highlight */}
        <div className="mt-3 pt-3 border-t border-slate-100">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-slate-600">
              {language === 'ta' ? 'சிறப்பு முன்பணம்' : 'Down Payment'}
            </span>
            <span className="font-mono text-xl font-bold text-[#0052A5] tabular-nums">
              {vehicle.downPaymentFormatted}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-600">
            {vehicle.tamilOfferText}
          </p>
        </div>

        {/* Clean tabular spec rows */}
        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs border-t border-slate-100 pt-3">
          <div>
            <dt className="text-slate-500">{language === 'ta' ? 'சுமை திறன்' : 'Payload'}</dt>
            <dd className="font-medium text-[#0B172A] tabular-nums mt-0.5">{vehicle.payload}</dd>
          </div>
          <div>
            <dt className="text-slate-500">{language === 'ta' ? 'ஆற்றல் / தூரம்' : 'Power / Range'}</dt>
            <dd className="font-medium text-[#0B172A] tabular-nums mt-0.5">{vehicle.powerOrRange}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-slate-500">{language === 'ta' ? 'சரக்கு தளம்' : 'Load Body'}</dt>
            <dd className="font-medium text-[#0B172A] mt-0.5">{vehicle.loadBody}</dd>
          </div>
        </dl>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5 mt-auto">
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="px-4 py-2.5 text-sm font-semibold text-[#0B172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
          >
            {language === 'ta' ? 'விவரம்' : 'Details'}
          </button>
        </div>
      </div>
    </article>
  );
}
