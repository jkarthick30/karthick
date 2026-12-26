import { useEffect, useRef } from 'react';
import { ImagePlus, Trash2, X } from 'lucide-react';
import { VEHICLES, type LanguageMode } from '../data/vehicles';
import type { PhotoMap } from '../hooks/useVehiclePhotos';

interface PhotoManagerModalProps {
  isOpen: boolean;
  language: LanguageMode;
  photos: PhotoMap;
  error: string;
  onClose: () => void;
  onUpload: (slotId: string, file: File) => Promise<boolean>;
  onRemove: (slotId: string) => void;
  onClearAll: () => void;
}

export function PhotoManagerModal({
  isOpen,
  language,
  photos,
  error,
  onClose,
  onUpload,
  onRemove,
  onClearAll,
}: PhotoManagerModalProps) {
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const uploadedCount = Object.keys(photos).length;

  const handleFileChange = async (slotId: string, fileList: FileList | null) => {
    if (!fileList || !fileList[0]) return;
    await onUpload(slotId, fileList[0]);
    const inputEl = inputRefs.current[slotId];
    if (inputEl) inputEl.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-manager-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B172A]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2
              id="photo-manager-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0B172A]"
            >
              {language === 'ta'
                ? 'அசல் டாடா வாகன புகைப்படங்களை பதிவேற்றவும்'
                : 'Upload Original Vehicle Photos'}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {language === 'ta'
                ? 'உங்கள் ஷோரூம் அல்லது அதிகாரப்பூர்வ புரோச்சர் புகைப்படங்களை நேரடியாக சேர்க்கலாம். இவை உங்கள் உலாவியில் மட்டுமே சேமிக்கப்படும்.'
                : 'Add your original Tata Motors showroom or brochure photos. Photos are resized automatically and saved locally in this browser.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo manager"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mx-6 mt-4 px-4 py-2.5 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg"
          >
            {error}
          </div>
        )}

        {/* Scrollable slot list */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Hero banner slot */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-24 aspect-[16/9] rounded-lg overflow-hidden bg-[#0B172A] shrink-0 border border-slate-200">
                {photos.hero ? (
                  <img
                    src={photos.hero}
                    alt="Uploaded hero showroom banner"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[10px] font-medium text-slate-300">
                    Hero 16:9
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0B172A]">
                  {language === 'ta' ? 'முகப்பு ஷோரூம் பேனர்' : 'Showroom Hero Banner'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {photos.hero ? 'Original photo active' : 'Recommended landscape photo (16:9)'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                ref={(el) => {
                  inputRefs.current.hero = el;
                }}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFileChange('hero', e.target.files)}
              />
              <button
                type="button"
                onClick={() => inputRefs.current.hero?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{photos.hero ? 'Replace' : 'Upload'}</span>
              </button>
              {photos.hero && (
                <button
                  type="button"
                  onClick={() => onRemove('hero')}
                  aria-label="Remove hero photo"
                  className="p-2 text-slate-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* All vehicle slots */}
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {VEHICLES.map((vehicle) => {
              const photoUrl = photos[vehicle.id];
              return (
                <div
                  key={vehicle.id}
                  className="p-3.5 sm:p-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className="w-16 h-12 rounded-md overflow-hidden border border-slate-200 shrink-0"
                      style={!photoUrl ? { backgroundColor: vehicle.colorHex } : undefined}
                    >
                      {photoUrl && (
                        <img
                          src={photoUrl}
                          alt={vehicle.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B172A] truncate">
                        {vehicle.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {vehicle.colorName} · {vehicle.downPaymentFormatted}
                        {photoUrl ? ' · Original photo added' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <input
                      ref={(el) => {
                        inputRefs.current[vehicle.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(vehicle.id, e.target.files)}
                    />
                    <button
                      type="button"
                      onClick={() => inputRefs.current[vehicle.id]?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0B172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <ImagePlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{photoUrl ? 'Replace' : 'Upload Photo'}</span>
                    </button>
                    {photoUrl && (
                      <button
                        type="button"
                        onClick={() => onRemove(vehicle.id)}
                        aria-label={`Remove photo for ${vehicle.name}`}
                        className="p-1.5 text-slate-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-600 tabular-nums">
            {uploadedCount} original {uploadedCount === 1 ? 'photo' : 'photos'} uploaded
          </div>
          <div className="flex items-center gap-3">
            {uploadedCount > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg transition-colors"
              >
                Remove All
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-sm font-semibold text-white bg-[#0B172A] hover:bg-slate-800 rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
