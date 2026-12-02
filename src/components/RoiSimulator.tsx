import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { UNIT_TYPES, IJAROH_BENEFITS } from '../data/harmoniaData';

interface RoiSimulatorProps {
  selectedUnitId: string;
  onChangeUnitId: (unitId: string) => void;
  onConsultUnit: (unitId: string) => void;
}

function formatRupiahFromJuta(juta: number): string {
  const value = Math.round(juta * 1_000_000);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatIdNumber(num: number, decimals = 2): string {
  return num.toFixed(decimals).replace('.', ',');
}

export function RoiSimulator({
  selectedUnitId,
  onChangeUnitId,
  onConsultUnit,
}: RoiSimulatorProps) {
  const [unitCount, setUnitCount] = useState<number>(1);
  const [includeCapitalGain, setIncludeCapitalGain] = useState<boolean>(true);

  const selectedUnit =
    UNIT_TYPES.find((u) => u.id === selectedUnitId) ?? UNIT_TYPES[0];

  const totalInvestmentJuta = selectedUnit.priceJuta * unitCount;
  const netProfitMonthJuta = selectedUnit.netProfitPerMonthJuta * unitCount;
  const netProfitYearJuta = netProfitMonthJuta * 12;
  const roomsCount =
    selectedUnit.bedrooms > 0 ? selectedUnit.bedrooms * unitCount : unitCount;
  const ijarohMonthlyJuta =
    selectedUnit.bedrooms > 0 ? roomsCount * 0.25 : 0;
  const grossMonthlyJuta = netProfitMonthJuta + ijarohMonthlyJuta;

  const activeRoiPercent = includeCapitalGain
    ? selectedUnit.roiTotalPercent
    : selectedUnit.roiBusinessPercent;
  const annualTotalReturnJuta = (totalInvestmentJuta * activeRoiPercent) / 100;

  return (
    <section
      id="roi"
      className="py-20 sm:py-24 bg-white border-y border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#B45309] tracking-wide">
            04. Simulasi Estimasi BEP & ROI
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
            Hitung Proyeksi Arus Kas dan Return Investasi Anda
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Simulasikan potensi pendapatan sewa bersih setelah Biaya Ijaroh (Rp
            250.000/kamar) serta proyeksi kenaikan nilai aset (capital gain 5%
            per tahun).
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="roi-unit-select"
                  className="block text-sm font-semibold text-[#0F172A] mb-2"
                >
                  Pilih Tipe Unit & Blok
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                  {UNIT_TYPES.map((unit) => {
                    const active = unit.id === selectedUnit.id;
                    return (
                      <button
                        key={unit.id}
                        type="button"
                        onClick={() => onChangeUnitId(unit.id)}
                        className={`px-3 py-2.5 text-left rounded-lg border text-xs transition-colors duration-150 ${
                          active
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-semibold truncate">
                          {unit.blok} · {unit.name}
                        </div>
                        <div
                          className={`font-mono tabular-nums mt-0.5 ${
                            active ? 'text-amber-300' : 'text-slate-500'
                          }`}
                        >
                          {unit.priceLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-[#0F172A]">
                    Jumlah Unit Investasi
                  </span>
                  <span className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums">
                    {unitCount} Unit
                  </span>
                </div>
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {[1, 2, 3, 4, 5].map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setUnitCount(qty)}
                      className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors duration-150 font-mono tabular-nums ${
                        unitCount === qty
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#0F172A]">
                      Sertakan Capital Gain (5% / thn)
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Menghitung ROI Total (ROI Bisnis + Apresiasi Aset)
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeCapitalGain}
                    onClick={() => setIncludeCapitalGain((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] ${
                      includeCapitalGain ? 'bg-[#0F172A]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 rounded-full bg-white shadow-sm transform transition-transform duration-150 ${
                        includeCapitalGain ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Ijaroh Management Fee Note */}
            <div className="pt-5 border-t border-slate-200">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-[#0F172A]">
                  Biaya Ijaroh (Management Fee)
                </span>
                <span className="text-xs font-mono font-semibold text-[#B45309] tabular-nums">
                  Rp 250.000 / kamar / bln
                </span>
              </div>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {IJAROH_BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-1.5 text-xs text-slate-600"
                  >
                    <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs text-slate-300">
                    {selectedUnit.blok} · {selectedUnit.category} · {unitCount}{' '}
                    Unit
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1">
                    Tipe {selectedUnit.name} ({selectedUnit.subtitle})
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-300 block">
                    Total Nilai Investasi
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-[#F59E0B] tabular-nums">
                    {formatRupiahFromJuta(totalInvestmentJuta)}
                  </span>
                </div>
              </div>

              {/* 4 Key Result KPIs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-white/10">
                <div>
                  <div className="text-xs text-slate-300">
                    Net Profit Bersih / Bulan
                  </div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums mt-1">
                    {formatRupiahFromJuta(netProfitMonthJuta)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-mono tabular-nums">
                    {formatRupiahFromJuta(netProfitYearJuta)} / tahun
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-300">
                    {includeCapitalGain
                      ? 'Estimasi ROI Total / Tahun'
                      : 'ROI Bisnis Kostan / Tahun'}
                  </div>
                  <div className="font-mono text-2xl sm:text-3xl font-bold text-[#F59E0B] tabular-nums mt-1">
                    {formatIdNumber(activeRoiPercent)}%
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-mono tabular-nums">
                    Setara {formatRupiahFromJuta(annualTotalReturnJuta)} / tahun
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-300">
                    Estimasi Balik Modal (BEP)
                  </div>
                  <div className="font-mono text-xl font-semibold tabular-nums mt-1">
                    {formatIdNumber(selectedUnit.bepYears)} Tahun
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Berdasarkan net profit tahunan bisnis sewa
                  </div>
                </div>

                <div>
                  <div className="text-xs text-slate-300">
                    {selectedUnit.bedrooms > 0
                      ? 'Estimasi Pendapatan Kotor / Bulan'
                      : 'Estimasi Sewa Komersial / Bulan'}
                  </div>
                  <div className="font-mono text-xl font-semibold tabular-nums mt-1">
                    {formatRupiahFromJuta(grossMonthlyJuta)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {selectedUnit.bedrooms > 0
                      ? `${selectedUnit.estimatedRoomRentLabel} × ${roomsCount} kamar`
                      : 'Unit Ruko 2 Lantai siap usaha'}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-300 leading-relaxed max-w-md">
                Angka merupakan proyeksi sesuai skema Kerja Sama Pengelolaan
                Harmonia dengan Garansi Okupansi 4+2 Tahun.
              </p>
              <button
                type="button"
                onClick={() => onConsultUnit(selectedUnit.id)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Kunci Simulasi Unit Ini</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Full Comparison Table */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Tabel Komparasi Proyeksi Seluruh Blok (A – H)
            </h3>
            <span className="text-xs text-slate-500">
              Klik baris untuk menyimulasikan unit
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4 whitespace-nowrap">Blok & Tipe</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Kapasitas</th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    Nilai Investasi
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    Net Profit / Bln
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    ROI Bisnis
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    ROI Total*
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap text-right">
                    Estimasi BEP
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {UNIT_TYPES.map((unit) => {
                  const isSelected = unit.id === selectedUnit.id;
                  return (
                    <tr
                      key={unit.id}
                      onClick={() => onChangeUnitId(unit.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-amber-50/70'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="font-semibold text-[#0F172A]">
                          {unit.blok} · {unit.name}
                        </span>
                        <span className="text-xs text-slate-500 block">
                          {unit.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-slate-600">
                        {unit.bedrooms > 0
                          ? `${unit.bedrooms} Kamar`
                          : '2 Lantai Ruko'}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono tabular-nums font-semibold text-[#0F172A]">
                        {unit.priceLabel}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono tabular-nums text-slate-700">
                        {unit.netProfitLabel}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono tabular-nums text-slate-700">
                        {formatIdNumber(unit.roiBusinessPercent)}%
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono tabular-nums font-bold text-[#B45309]">
                        {formatIdNumber(unit.roiTotalPercent)}%
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right font-mono tabular-nums text-slate-700">
                        {formatIdNumber(unit.bepYears)} thn
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-500 mt-3 leading-relaxed">
            *Estimasi Capital Gain 5% per tahun. Perhitungan berdasarkan skema
            Kerja Sama Pengelolaan (net profit setelah Biaya Ijaroh Rp
            250.000/kamar). Harga sewa per kamar = Net Profit / Jumlah Kamar +
            Rp 250.000. Angka merupakan proyeksi dan dapat berubah sesuai
            kondisi pasar.
          </p>
        </div>
      </div>
    </section>
  );
}
