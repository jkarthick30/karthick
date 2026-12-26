import { useMemo, useState } from 'react';
import { ImagePlus, MessageCircle, Phone, Search, X } from 'lucide-react';
import { EmiCalculator } from './components/EmiCalculator';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InquirySection } from './components/InquirySection';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { VehicleCard } from './components/VehicleCard';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import {
  buildWhatsAppUrl,
  DEALER_PHONE,
  DEALER_PHONE_TEL,
  OFFER_TIERS,
  VEHICLES,
  type FuelType,
  type LanguageMode,
  type OfferTierId,
  type Vehicle,
} from './data/vehicles';
import { useVehiclePhotos } from './hooks/useVehiclePhotos';

const FUEL_OPTIONS: Array<FuelType | 'All'> = ['All', 'Diesel', 'Petrol', 'CNG', 'Electric'];

export default function App() {
  const [language, setLanguage] = useState<LanguageMode>('en');
  const [activeTier, setActiveTier] = useState<OfferTierId | 'all'>('all');
  const [activeFuel, setActiveFuel] = useState<FuelType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailVehicle, setDetailVehicle] = useState<Vehicle | null>(null);
  const [calculatorVehicleId, setCalculatorVehicleId] = useState<string>(VEHICLES[0].id);
  const [photoManagerOpen, setPhotoManagerOpen] = useState(false);

  const {
    photos,
    error: photoError,
    clearError: clearPhotoError,
    uploadPhoto,
    removePhoto,
    clearAllPhotos,
    uploadedCount,
  } = useVehiclePhotos();

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VEHICLES.filter((vehicle) => {
      if (activeTier !== 'all' && vehicle.tierId !== activeTier) return false;
      if (activeFuel !== 'All' && vehicle.fuelType !== activeFuel) return false;
      if (q) {
        const haystack = `${vehicle.name} ${vehicle.series} ${vehicle.fuelType} ${vehicle.colorName} ${vehicle.downPaymentFormatted}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeTier, activeFuel, searchQuery]);

  const activeTierObj = useMemo(
    () => OFFER_TIERS.find((t) => t.id === activeTier) ?? null,
    [activeTier]
  );

  const handleHeroSelectTier = (tierId: OfferTierId) => {
    setActiveTier(tierId);
    setActiveFuel('All');
    const el = document.getElementById('vehicles');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCalculatorFromModal = (vehicleId: string) => {
    setCalculatorVehicleId(vehicleId);
    setDetailVehicle(null);
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const clearFilters = () => {
    setActiveTier('all');
    setActiveFuel('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B172A]">
      <Header language={language} />

      <main className="flex-1">
        <Hero
          language={language}
          activeTier={activeTier}
          heroPhotoUrl={photos.hero}
          onSelectTier={handleHeroSelectTier}
        />

        {/* Complete Vehicle Lineup & Down Payment Offers */}
        <section id="vehicles" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0052A5]">
                {language === 'ta' ? 'முழு வாகன வரிசை' : 'Complete Commercial Lineup'}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B172A] tracking-tight">
                {language === 'ta'
                  ? 'டாடா மோட்டார்ஸ் மாடல்கள் & முன்பணம் சலுகைகள்'
                  : 'All Models & Down Payment Offers'}
              </h2>
              {activeTierObj && (
                <p className="mt-2 text-sm text-slate-600">
                  {activeTierObj.tamilHeadline} · {language === 'ta' ? activeTierObj.descriptionTa : activeTierObj.descriptionEn}
                </p>
              )}
            </div>

            {/* Toolbar controls placed outside top bar */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  clearPhotoError();
                  setPhotoManagerOpen(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#0B172A] bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
              >
                <ImagePlus className="w-4 h-4 text-[#0052A5] shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? uploadedCount > 0
                      ? `புகைப்படங்கள் (${uploadedCount})`
                      : 'அசல் புகைப்படம் சேர்'
                    : uploadedCount > 0
                      ? `Original Photos (${uploadedCount})`
                      : 'Upload Original Photos'}
                </span>
              </button>

              <div
                role="group"
                aria-label="Language switch"
                className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    language === 'en'
                      ? 'bg-white text-[#0B172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B172A]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ta')}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    language === 'ta'
                      ? 'bg-white text-[#0B172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B172A]'
                  }`}
                >
                  தமிழ்
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Offer Tier Filter Bar */}
          <div className="mt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
              <button
                type="button"
                onClick={() => setActiveTier('all')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] ${
                  activeTier === 'all'
                    ? 'bg-[#0B172A] text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {language === 'ta' ? `அனைத்தும் (${VEHICLES.length})` : `All Models (${VEHICLES.length})`}
              </button>

              {OFFER_TIERS.map((tier) => {
                const isActive = activeTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setActiveTier(tier.id)}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] ${
                      isActive
                        ? 'bg-[#0052A5] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {tier.shortLabel} · {tier.downPaymentFormatted}
                  </button>
                );
              })}
            </div>

            {/* Fuel filter + search row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {FUEL_OPTIONS.map((fuel) => {
                  const isActive = activeFuel === fuel;
                  return (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => setActiveFuel(fuel)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-slate-800 text-white'
                          : 'text-slate-600 hover:bg-slate-200/70'
                      }`}
                    >
                      {fuel === 'All' && language === 'ta' ? 'அனைத்து எரிபொருள்' : fuel}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'ta' ? 'வாகனத்தை தேடுக...' : 'Search model or color...'}
                  aria-label="Search vehicle models"
                  className="w-full h-10 pl-9 pr-8 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Uniform 3-column catalog grid */}
          {filteredVehicles.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  language={language}
                  originalPhotoUrl={photos[vehicle.id]}
                  onViewDetails={(v) => setDetailVehicle(v)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-[#0B172A]">
                {language === 'ta'
                  ? 'இந்த வடிகட்டலுக்கு வாகனங்கள் இல்லை.'
                  : 'No vehicles match your current filters.'}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {language === 'ta'
                  ? `அனைத்து ${VEHICLES.length} டாடா வாகனங்களையும் காண வடிகட்டலை மீட்டமைக்கவும்.`
                  : `Reset filters to browse all ${VEHICLES.length} Tata Motors commercial vehicles.`}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors"
              >
                {language === 'ta' ? 'அனைத்தையும் காட்டு' : 'Show All Vehicles'}
              </button>
            </div>
          )}
        </section>

        <EmiCalculator
          selectedVehicleId={calculatorVehicleId}
          onSelectVehicleId={setCalculatorVehicleId}
          language={language}
        />

        <InquirySection
          language={language}
          preselectedVehicleId={calculatorVehicleId}
        />
      </main>

      <Footer language={language} />

      {/* Mobile sticky contact bar (56px height — well within 15% mobile viewport cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 h-14 bg-white border-t border-slate-200 grid grid-cols-2 shadow-[0_-2px_10px_rgba(11,23,42,0.08)]">
        <a
          href={DEALER_PHONE_TEL}
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#0052A5] active:bg-slate-50 border-r border-slate-200 tabular-nums"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call {DEALER_PHONE}</span>
        </a>
        <a
          href={buildWhatsAppUrl('Hello VST Motors, I am interested in Tata Motors commercial vehicles down payment offers.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#15803D] active:bg-[#166534]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      <VehicleDetailModal
        vehicle={detailVehicle}
        language={language}
        originalPhotoUrl={detailVehicle ? photos[detailVehicle.id] : undefined}
        onClose={() => setDetailVehicle(null)}
        onOpenCalculator={handleOpenCalculatorFromModal}
        onUploadPhoto={uploadPhoto}
        onRemovePhoto={removePhoto}
      />

      <PhotoManagerModal
        isOpen={photoManagerOpen}
        language={language}
        photos={photos}
        error={photoError}
        onClose={() => setPhotoManagerOpen(false)}
        onUpload={uploadPhoto}
        onRemove={removePhoto}
        onClearAll={clearAllPhotos}
      />
    </div>
  );
}
