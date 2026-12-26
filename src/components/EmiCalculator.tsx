import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, RotateCcw } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatINR,
  VEHICLES,
  type LanguageMode,
} from '../data/vehicles';

interface EmiCalculatorProps {
  selectedVehicleId: string;
  onSelectVehicleId: (id: string) => void;
  language: LanguageMode;
}

export function EmiCalculator({
  selectedVehicleId,
  onSelectVehicleId,
  language,
}: EmiCalculatorProps) {
  const vehicle = useMemo(
    () => VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0],
    [selectedVehicleId]
  );

  const [downPayment, setDownPayment] = useState<number>(vehicle.downPayment);
  const [interestRate, setInterestRate] = useState<number>(9.5);
  const [tenureMonths, setTenureMonths] = useState<number>(48);

  useEffect(() => {
    setDownPayment(vehicle.downPayment);
  }, [vehicle.id, vehicle.downPayment]);

  const maxDownPayment = Math.round(vehicle.indicativePrice * 0.7);
  const minDownPayment = vehicle.downPayment;

  const { loanAmount, monthlyEmi, totalInterest, totalPayable } = useMemo(() => {
    const principal = Math.max(0, vehicle.indicativePrice - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    if (monthlyRate === 0 || principal === 0) {
      const emi = tenureMonths > 0 ? principal / tenureMonths : 0;
      return {
        loanAmount: principal,
        monthlyEmi: emi,
        totalInterest: 0,
        totalPayable: principal,
      };
    }
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    const emi = (principal * monthlyRate * factor) / (factor - 1);
    const payable = emi * tenureMonths;
    return {
      loanAmount: principal,
      monthlyEmi: emi,
      totalInterest: payable - principal,
      totalPayable: payable,
    };
  }, [vehicle.indicativePrice, downPayment, interestRate, tenureMonths]);

  const handleReset = () => {
    setDownPayment(vehicle.downPayment);
    setInterestRate(9.5);
    setTenureMonths(48);
  };

  const whatsappMessage = `Hello VST Motors, please send me the exact finance quote for ${vehicle.name}.\nDown Payment: ${formatINR(downPayment)}\nTenure: ${tenureMonths} months\nEst. Monthly EMI: ${formatINR(Math.round(monthlyEmi))}`;
  const whatsAppUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <section
      id="calculator"
      className="bg-white border-y border-slate-200 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0052A5]">
            {language === 'ta' ? 'எளிய கடன் திட்டம்' : 'Commercial Finance Estimator'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0B172A] tracking-tight">
            {language === 'ta'
              ? 'உங்கள் மாதாந்திர EMI தொகையை கணக்கிடுங்கள்'
              : 'Estimate Your Monthly EMI'}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {language === 'ta'
              ? 'நீங்கள் தேர்ந்தெடுக்கும் வாகனத்தின் சிறப்பு முன்பண தொகையிலிருந்து தொடங்கவும். துல்லியமான ஆன்-ரோடு விலை மற்றும் வட்டி விகிதத்திற்கு VST Motors-ஐ தொடர்பு கொள்ளவும்.'
              : 'Start directly from our special down payment schemes. Indicative figures help you plan monthly cash flow before confirming your exact finance sanction at VST Motors.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Controls panel */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label
                htmlFor="emi-vehicle-select"
                className="block text-sm font-semibold text-[#0B172A] mb-2"
              >
                {language === 'ta' ? 'வாகனத்தை தேர்ந்தெடுக்கவும்' : 'Select Tata Commercial Vehicle'}
              </label>
              <select
                id="emi-vehicle-select"
                value={vehicle.id}
                onChange={(e) => onSelectVehicleId(e.target.value)}
                className="w-full h-12 px-4 text-sm font-medium text-[#0B172A] bg-[#F8FAFC] border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0052A5] focus:border-[#0052A5]"
              >
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} — Down Payment {v.downPaymentFormatted}
                  </option>
                ))}
              </select>
            </div>

            {/* Down payment slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="emi-downpayment"
                  className="text-sm font-semibold text-[#0B172A]"
                >
                  {language === 'ta' ? 'முன்பணம் (Down Payment)' : 'Down Payment'}
                </label>
                <span className="font-mono text-lg font-bold text-[#0052A5] tabular-nums">
                  {formatINR(downPayment)}
                </span>
              </div>
              <input
                id="emi-downpayment"
                type="range"
                min={minDownPayment}
                max={maxDownPayment}
                step={5000}
                value={Math.min(Math.max(downPayment, minDownPayment), maxDownPayment)}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="dealer-slider w-full"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>
                  {language === 'ta' ? 'குறைந்தபட்ச சலுகை' : 'Offer min'}: {formatINR(minDownPayment)}
                </span>
                <span>{formatINR(maxDownPayment)}</span>
              </div>
            </div>

            {/* Tenure selector buttons */}
            <div>
              <span className="block text-sm font-semibold text-[#0B172A] mb-2">
                {language === 'ta' ? 'கடன் காலம் (மாதங்கள்)' : 'Repayment Tenure'}
              </span>
              <div className="grid grid-cols-5 gap-2">
                {[12, 24, 36, 48, 60].map((months) => {
                  const active = tenureMonths === months;
                  return (
                    <button
                      key={months}
                      type="button"
                      onClick={() => setTenureMonths(months)}
                      className={`py-2.5 text-sm font-semibold rounded-lg border transition-colors tabular-nums whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] ${
                        active
                          ? 'bg-[#0052A5] text-white border-[#0052A5]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {months}m
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interest rate slider */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <label
                  htmlFor="emi-interest"
                  className="text-sm font-semibold text-[#0B172A]"
                >
                  {language === 'ta' ? 'ஆண்டு வட்டி விகிதம்' : 'Indicative Interest Rate (p.a.)'}
                </label>
                <span className="font-mono text-lg font-bold text-[#0B172A] tabular-nums">
                  {interestRate.toFixed(1)}%
                </span>
              </div>
              <input
                id="emi-interest"
                type="range"
                min={7.5}
                max={16.0}
                step={0.5}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="dealer-slider w-full"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>7.5%</span>
                <span>16.0%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0052A5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] rounded"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'ta' ? 'சலுகை முன்பணத்திற்கு மீட்டமை' : 'Reset to offer down payment'}</span>
            </button>
          </div>

          {/* Results summary card */}
          <div className="lg:col-span-5 bg-[#0B172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-sky-300">
                {language === 'ta' ? 'தோராய மாதாந்திர தவணை' : 'Estimated Monthly EMI'}
              </p>
              <p className="mt-2 font-mono text-4xl sm:text-5xl font-bold tracking-tight tabular-nums text-white">
                {formatINR(Math.round(monthlyEmi))}
              </p>
              <p className="mt-2 text-xs text-slate-300">
                {vehicle.name} · {tenureMonths} {language === 'ta' ? 'மாதங்கள்' : 'months'}
              </p>

              <dl className="mt-8 space-y-3.5 text-sm border-t border-white/15 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    {language === 'ta' ? 'தோராய வாகன விலை' : 'Indicative Price'}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatINR(vehicle.indicativePrice)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    {language === 'ta' ? 'உங்கள் முன்பணம்' : 'Selected Down Payment'}
                  </dt>
                  <dd className="font-mono font-medium text-amber-300 tabular-nums">
                    {formatINR(downPayment)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    {language === 'ta' ? 'கடன் தொகை' : 'Loan Amount'}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatINR(loanAmount)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-slate-300">
                    {language === 'ta' ? 'மொத்த வட்டி' : 'Total Interest'}
                  </dt>
                  <dd className="font-mono font-medium tabular-nums">
                    {formatINR(Math.round(totalInterest))}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 pt-3.5 border-t border-white/15 font-semibold">
                  <dt>{language === 'ta' ? 'மொத்த திருப்பி செலுத்தும் தொகை' : 'Total Payable'}</dt>
                  <dd className="font-mono tabular-nums">{formatINR(Math.round(totalPayable))}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B172A] focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {language === 'ta'
                    ? 'இந்த EMI விவரத்தை WhatsApp-ல் பெறுக'
                    : 'Get Exact Quote on WhatsApp'}
                </span>
              </a>
              <p className="mt-3 text-[11px] text-slate-400 leading-snug">
                {language === 'ta'
                  ? '*இவை தோராய கணக்கீடுகள் மட்டுமே. இறுதி கடன் தொகை மற்றும் வட்டி விகிதம் வங்கி ஒப்புதலுக்கு உட்பட்டது.'
                  : '*Indicative calculation only. Final on-road price, loan eligibility, and interest rate depend on finance partner approval.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
