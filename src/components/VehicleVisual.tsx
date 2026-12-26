import type { Vehicle } from '../data/vehicles';

interface VehicleVisualProps {
  vehicle: Vehicle;
  originalPhotoUrl?: string;
  className?: string;
  variant?: 'card' | 'modal';
}

export function VehicleVisual({
  vehicle,
  originalPhotoUrl,
  className = '',
  variant = 'card',
}: VehicleVisualProps) {
  if (originalPhotoUrl) {
    return (
      <img
        src={originalPhotoUrl}
        alt={`${vehicle.name} original showroom photo in ${vehicle.colorName}`}
        className={`w-full h-full object-cover object-center ${className}`}
      />
    );
  }

  const isLight = vehicle.colorIsLight;
  const primaryText = isLight ? 'text-[#0B172A]' : 'text-white';
  const mutedText = isLight ? 'text-[#0B172A]/65' : 'text-white/75';
  const borderColor = isLight ? 'border-[#0B172A]/12' : 'border-white/15';
  const surfaceGradient = `linear-gradient(145deg, ${vehicle.colorHex} 0%, ${vehicle.colorAccentHex} 100%)`;

  return (
    <div
      style={{ background: surfaceGradient }}
      className={`w-full h-full flex flex-col justify-between select-none ${
        variant === 'modal' ? 'p-7 sm:p-8' : 'p-5'
      } ${className}`}
    >
      {/* Top row: Official exterior color & fuel */}
      <div className={`flex items-center justify-between gap-2 text-xs font-medium ${mutedText}`}>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full border shrink-0"
            style={{
              backgroundColor: vehicle.colorHex,
              borderColor: isLight ? 'rgba(11,23,42,0.28)' : 'rgba(255,255,255,0.45)',
            }}
          />
          <span>{vehicle.colorName}</span>
        </span>
        <span>{vehicle.fuelType}</span>
      </div>

      {/* Center: Clean automotive showroom typographic plate */}
      <div className="my-auto py-4">
        <p className={`text-xs font-medium ${mutedText}`}>{vehicle.series}</p>
        <p
          className={`mt-1 font-display font-bold tracking-tight leading-tight ${primaryText} ${
            variant === 'modal' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {vehicle.shortTitle}
        </p>
        <p className={`mt-1.5 text-xs ${mutedText}`}>
          VST Motors · Original photo slot
        </p>
      </div>

      {/* Bottom spec strip */}
      <div
        className={`pt-3 border-t flex items-center justify-between gap-3 text-xs font-semibold tabular-nums ${borderColor} ${primaryText}`}
      >
        <span>{vehicle.payload} Payload</span>
        <span>{vehicle.downPaymentFormatted} Down Payment</span>
      </div>
    </div>
  );
}
