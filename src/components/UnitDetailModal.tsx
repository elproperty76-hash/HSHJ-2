import { useEffect, useState } from 'react';
import { X, ArrowUpRight, Calculator } from 'lucide-react';
import { UnitType } from '../data/harmoniaData';
import { SafeImage } from './SafeImage';

interface UnitDetailModalProps {
  unit: UnitType | null;
  onClose: () => void;
  onSelectForSimulation: (unitId: string) => void;
  onSelectForConsultation: (unitId: string) => void;
}

type MediaTab = 'eksterior' | 'interior' | 'denah';

export function UnitDetailModal({
  unit,
  onClose,
  onSelectForSimulation,
  onSelectForConsultation,
}: UnitDetailModalProps) {
  const [activeTab, setActiveTab] = useState<MediaTab>('eksterior');

  useEffect(() => {
    setActiveTab('eksterior');
  }, [unit?.id]);

  useEffect(() => {
    if (!unit) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unit, onClose]);

  if (!unit) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unit-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {unit.blok} · {unit.category} · Tersedia {unit.totalUnits} Unit
            </p>
            <h3
              id="unit-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight"
            >
              Tipe {unit.name} — {unit.subtitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail unit"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Media Switcher */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'eksterior', label: 'Fasad Eksterior' },
                  { id: 'interior', label: 'Interior Kamar' },
                  { id: 'denah', label: 'Denah Tata Ruang' },
                ] as { id: MediaTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'eksterior' && (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src={unit.imageExterior}
                  alt={`Fasad Eksterior Tipe ${unit.name}`}
                  className="w-full h-[320px] sm:h-[440px] object-cover"
                />
              </div>
            )}

            {activeTab === 'interior' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <SafeImage
                    src={unit.imageInterior1}
                    alt={`Interior Kamar Tipe ${unit.name}`}
                    className="w-full h-[220px] sm:h-[260px] object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <SafeImage
                    src={unit.imageInterior2}
                    alt={`Kamar Mandi / Ruangan Tipe ${unit.name}`}
                    className="w-full h-[220px] sm:h-[260px] object-cover"
                  />
                </div>
              </div>
            )}

            {activeTab === 'denah' && (
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white p-4 flex justify-center">
                <SafeImage
                  src={unit.imageFloorplan}
                  alt={`Denah Tata Ruang Tipe ${unit.name}`}
                  className="max-h-[480px] w-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Right: Specs & Financial Proof */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-medium text-slate-500">Nilai Investasi</div>
              <div className="font-display text-3xl font-bold text-[#0F172A] font-mono tabular-nums mt-1">
                {unit.priceLabel}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mt-3">
                {unit.description}
              </p>
              {unit.variants && (
                <p className="text-xs text-slate-500 mt-2">
                  Varian siteplan: {unit.variants.join(' · ')}
                </p>
              )}
            </div>

            <div className="border-t border-slate-200 pt-5 grid grid-cols-2 gap-y-4 gap-x-6">
              <div>
                <div className="text-xs text-slate-500">Luas Tanah / Bangunan</div>
                <div className="text-sm font-semibold text-[#0F172A] font-mono tabular-nums mt-0.5">
                  {unit.landArea} / {unit.buildingArea}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Konfigurasi Ruang</div>
                <div className="text-sm font-semibold text-[#0F172A] mt-0.5">
                  {unit.bedrooms > 0
                    ? `${unit.bedrooms} KT · ${unit.bathrooms} KM`
                    : `${unit.floors} · ${unit.bathrooms} KM`}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Net Profit / Bulan</div>
                <div className="text-sm font-semibold text-[#0F172A] font-mono tabular-nums mt-0.5">
                  {unit.netProfitLabel}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">ROI Bisnis / ROI Total</div>
                <div className="text-sm font-semibold text-[#B45309] font-mono tabular-nums mt-0.5">
                  {unit.roiBusinessPercent.toString().replace('.', ',')}% /{' '}
                  {unit.roiTotalPercent.toString().replace('.', ',')}%
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Estimasi BEP</div>
                <div className="text-sm font-semibold text-[#0F172A] font-mono tabular-nums mt-0.5">
                  {unit.bepYears.toString().replace('.', ',')} Tahun
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Kelengkapan</div>
                <div className="text-sm font-semibold text-[#0F172A] mt-0.5">
                  {unit.extraFeature || unit.furnished}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onSelectForConsultation(unit.id);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Konsultasi Unit Ini</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectForSimulation(unit.id);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4" />
                <span>Simulasi ROI</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
