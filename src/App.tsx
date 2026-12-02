import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Bus,
  FileDown,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  KEY_ADVANTAGES,
  LOCATION_DISTANCES,
  SITE_METRICS,
  UNIT_TYPES,
  UnitType,
} from './data/harmoniaData';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { UnitDetailModal } from './components/UnitDetailModal';
import { RoiSimulator } from './components/RoiSimulator';
import { LegalAndSpecsSection } from './components/LegalAndSpecsSection';
import { ConsultationForm } from './components/ConsultationForm';

type UnitFilter =
  | 'Semua'
  | 'Rukost Mezzanine'
  | 'Rumah Kost'
  | 'Apart Kost'
  | 'Ruko Komersial';

type LocationVisual = 'peta' | 'shuttle' | 'koridor' | 'gerbang';

const FILTER_OPTIONS: UnitFilter[] = [
  'Semua',
  'Rukost Mezzanine',
  'Rumah Kost',
  'Apart Kost',
  'Ruko Komersial',
];

export default function App() {
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('Semua');
  const [activeUnitModal, setActiveUnitModal] = useState<UnitType | null>(null);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('dara');
  const [locationVisual, setLocationVisual] = useState<LocationVisual>('peta');

  const filteredUnits =
    unitFilter === 'Semua'
      ? UNIT_TYPES
      : UNIT_TYPES.filter((u) => u.category === unitFilter);

  const handleSelectForSimulation = (unitId: string) => {
    setSelectedUnitId(unitId);
    const el = document.getElementById('roi');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectForConsultation = (unitId: string) => {
    setSelectedUnitId(unitId);
    const el = document.getElementById('konsultasi');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111827]">
      <Header />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="pt-10 pb-12 sm:pt-16 sm:pb-16 bg-white border-b border-slate-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Column: Proposition & Primary CTA */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-xs sm:text-sm font-medium text-[#B45309] tracking-wide">
                  Ekspansi Tahap 2 · Ring 1 UNPAD &amp; ITB Jatinangor
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold text-[#0F172A] leading-[1.1] tracking-tight mt-3 text-balance">
                  Peluang Investasi Aset Produktif di Pusat Pendidikan Jatinangor
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-5 max-w-[54ch]">
                  Miliki unit Rukost Mezzanine, Rumah Kost, Apartkost, atau Ruko
                  Komersial berkonsep Modern Contemporary dengan{' '}
                  <span className="font-semibold text-[#0F172A]">
                    Garansi Okupansi 4+2 Tahun
                  </span>
                  , Legalitas SHM, serta skema pembayaran syariah tanpa riba dan
                  tanpa KPR bank.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#unit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2"
                  >
                    <span>Lihat Pilihan Unit &amp; ROI</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="/assets/aistudio/PK_HSHJ_Tahap_2_Revisi_2026_12_01_compressed_1a6f0ee9.pdf"
                    download="Product-Knowledge-Harmonia-Student-House-Jatinangor-Tahap-2.pdf"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <FileDown className="w-4 h-4 text-[#B45309]" />
                    <span>Unduh Brosur PDF</span>
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                  <span>Dikembangkan oleh Harmonia Group</span>
                  <span aria-hidden="true">·</span>
                  <span>Jl. Cikuda, Jatinangor</span>
                  <span aria-hidden="true">·</span>
                  <span>Mulai dari Rp 250 Juta (Full Furnished)</span>
                </div>
              </div>

              {/* Right Column: Hero Architectural Render */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]">
                  <SafeImage
                    src="/assets/images/cover-facade.jpg"
                    alt="Fasad arsitektur modern Harmonia Student House Jatinangor Ekspansi Tahap 2"
                    className="w-full h-full lg:h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 sm:p-6">
                    <p className="text-xs font-medium text-amber-300">
                      Desain Modern Contemporary · Tropical Minimalist
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      118 Total Unit Tersedia dalam 8 Blok Ekspansi Tahap 2
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column KPI Strip Below Hero Split */}
            <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {SITE_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="font-display font-mono text-2xl sm:text-3xl font-bold text-[#0F172A] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-[#0F172A]">
                    {metric.label}
                  </div>
                  <div className="text-xs text-slate-500 leading-relaxed">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. LOKASI STRATEGIS & EKOSISTEM KAWASAN */}
        <section id="lokasi" className="py-20 sm:py-24 bg-[#FAFAFA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left: Visual Switcher */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#B45309] tracking-wide">
                      01. Lokasi Strategis · Jl. Cikuda, Jatinangor
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight mt-1 text-balance">
                      Dikelilingi Kampus Ternama dengan Permintaan Sewa Stabil
                    </h2>
                  </div>
                </div>

                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  {(
                    [
                      { id: 'peta', label: 'Peta Akses' },
                      { id: 'shuttle', label: 'Armada Shuttle Bus' },
                      { id: 'gerbang', label: 'Gerbang & Ruko' },
                      { id: 'koridor', label: 'Koridor Hunian' },
                    ] as { id: LocationVisual; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLocationVisual(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        locationVisual === item.id
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                  {locationVisual === 'peta' && (
                    <SafeImage
                      src="/assets/images/location-map.jpg"
                      alt="Peta lokasi strategis Harmonia Student House Jatinangor di Jalan Cikuda"
                      className="w-full h-[320px] sm:h-[400px] object-contain bg-white p-4"
                    />
                  )}
                  {locationVisual === 'shuttle' && (
                    <SafeImage
                      src="/assets/images/shuttle-bus.jpg"
                      alt="Fasilitas Shuttle Bus dan Halte Harmonia Student House Jatinangor"
                      className="w-full h-[320px] sm:h-[400px] object-cover"
                    />
                  )}
                  {locationVisual === 'gerbang' && (
                    <SafeImage
                      src="/assets/images/gate-shuttle.jpg"
                      alt="Gerbang utama One Gate System dan kawasan komersial Harmonia"
                      className="w-full h-[320px] sm:h-[400px] object-cover"
                    />
                  )}
                  {locationVisual === 'koridor' && (
                    <SafeImage
                      src="/assets/images/corridor-sunset.jpg"
                      alt="Suasana koridor hunian mahasiswa Harmonia Student House Jatinangor"
                      className="w-full h-[320px] sm:h-[400px] object-cover"
                    />
                  )}
                </div>
              </div>

              {/* Right: Travel Times & Market Demand */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                    <MapPin className="w-4 h-4 text-[#D97706]" />
                    <span>Estimasi Waktu Tempuh dari Kawasan</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Menjawab kebutuhan mobilitas lebih dari 55.000 mahasiswa
                    aktif di Jatinangor.
                  </p>
                </div>

                <div className="divide-y divide-slate-200">
                  {LOCATION_DISTANCES.map((loc) => (
                    <div
                      key={loc.name}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <span className="text-sm font-medium text-slate-700">
                        {loc.name}
                      </span>
                      <span className="font-mono text-sm font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                        {loc.time}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-start gap-3">
                  <Bus className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Tersedia halte khusus dan layanan{' '}
                    <span className="font-semibold text-[#0F172A]">
                      Shuttle Bus Harmonia
                    </span>{' '}
                    yang memudahkan mobilitas penghuni menuju kampus UNPAD, ITB,
                    dan IKOPIN.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. KEUNGGULAN & KONSEP KEPEMILIKAN SYARIAH */}
        <section
          id="keunggulan"
          className="py-20 sm:py-24 bg-white border-y border-slate-200"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[#B45309] tracking-wide">
                  02. Keunggulan &amp; Sistem Kepemilikan Mudah
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
                  Mengembangkan Hunian, Menghadirkan Peluang Aset Produktif
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Terinspirasi semangat Mojang Priangan dan kisah Cekungan
                  Bandung, setiap blok diberi nama Ayman, Bajra, Cindy, Dara,
                  Eulis, Fathya, Geiby, hingga Harmonia dalam satu ekosistem
                  lengkap dengan taman, area parkir, serta area masjid.
                </p>
              </div>
            </div>

            {/* Asymmetric Bento Grid */}
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 4 Numbered Advantage Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {KEY_ADVANTAGES.map((adv) => (
                  <div
                    key={adv.index}
                    className="rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#B45309]">
                        {adv.index}.
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#0F172A] mt-2">
                        {adv.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        {adv.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Tall Visual Bento Showcase */}
              <div className="lg:col-span-5 grid grid-rows-2 gap-6">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[200px]">
                  <SafeImage
                    src="/assets/images/hero-facade.jpg"
                    alt="Arsitektur Modern Contemporary dengan sentuhan Tropical Minimalist Harmonia Tahap 2"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-5">
                    <div className="text-xs text-amber-300 font-medium">
                      Arsitektur Beridentitas
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Komposisi Geometris, Aksen Kayu &amp; Warna Kontras
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[180px]">
                    <SafeImage
                      src="/assets/images/interior-loft.jpg"
                      alt="Interior kamar tidur mezzanine full furnished Harmonia"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 min-h-[180px]">
                    <SafeImage
                      src="/assets/images/garden-walkway.jpg"
                      alt="Area taman hijau dan jalur pedestrian kawasan Harmonia"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Pillars of Ownership */}
            <div className="mt-10 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <ShieldCheck className="w-4 h-4 text-[#D97706]" />
                  <span>Sertifikat Hak Milik (SHM)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Kepemilikan langsung atas sebidang tanah dan bangunan untuk
                  pilihan 2 kamar, 4 kamar, hingga ruko komersial 2 lantai.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Sparkles className="w-4 h-4 text-[#D97706]" />
                  <span>Skema Pembayaran Syariah</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tersedia pilihan pembayaran cash keras maupun cicilan sesuai
                  prinsip syariah: tanpa riba, tanpa KPR bank, dan tanpa gharar.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                  <Building2 className="w-4 h-4 text-[#D97706]" />
                  <span>Pengelolaan Profesional</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Kerja Sama Pengelolaan transparan mencakup pemasaran,
                  utilitas, housekeeping, serta perawatan unit berkelanjutan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. KATALOG UNIT & DENAH INTERAKTIF */}
        <section id="unit" className="py-20 sm:py-24 bg-[#FAFAFA]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#B45309] tracking-wide">
                  03. Katalog Blok A – Blok H (Ekspansi Tahap 2)
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
                  Pilih Tipe Unit Sesuai Target Investasi Anda
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  Klik unit untuk melihat galeri eksterior, interior siap huni,
                  serta denah tata ruang lengkap beserta dimensi ukurannya.
                </p>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter tipe unit"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
              >
                {FILTER_OPTIONS.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={unitFilter === category}
                    onClick={() => setUnitFilter(category)}
                    className={`px-3 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      unitFilter === category
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Unit Cards Grid */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUnits.map((unit) => (
                <article
                  key={unit.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="relative h-56 bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={unit.imageExterior}
                        alt={`Eksterior ${unit.blok} Tipe ${unit.name}`}
                        className="w-full h-full object-cover"
                        onClick={() => setActiveUnitModal(unit)}
                      />
                    </div>

                    <div className="p-6">
                      {/* Clean unboxed metadata line */}
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
                        <span>{unit.blok}</span>
                        <span aria-hidden="true">·</span>
                        <span>{unit.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{unit.totalUnits} Unit</span>
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-[#0F172A]">
                          Tipe {unit.name}
                        </h3>
                        <span className="font-mono text-lg font-bold text-[#0F172A] tabular-nums whitespace-nowrap">
                          {unit.priceLabel}
                        </span>
                      </div>

                      <p className="text-xs text-slate-500 mt-0.5">
                        {unit.subtitle} · LT {unit.landArea} / LB{' '}
                        {unit.buildingArea}
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-2">
                        {unit.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-slate-200 grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-slate-500 block">
                            Net Profit
                          </span>
                          <span className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5 block">
                            {unit.netProfitLabel}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">
                            ROI Total
                          </span>
                          <span className="font-mono font-bold text-[#B45309] tabular-nums mt-0.5 block">
                            {unit.roiTotalPercent.toString().replace('.', ',')}%
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">BEP</span>
                          <span className="font-mono font-semibold text-[#0F172A] tabular-nums mt-0.5 block">
                            {unit.bepYears.toString().replace('.', ',')} thn
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveUnitModal(unit)}
                      className="flex-1 px-4 py-2.5 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      Lihat Denah &amp; Galeri
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectForConsultation(unit.id)}
                      className="inline-flex items-center justify-center gap-1 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Pilih Unit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Interior Quality Strip */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src="/assets/images/interior-bright.jpg"
                  alt="Desain kamar tidur mahasiswa full furnished dengan pencahayaan alami"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Kamar Tidur Siap Huni
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Dipan kayu plitur, kasur Royal Foam, lemari, dan meja belajar.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src="/assets/images/interior-desk.jpg"
                  alt="Area belajar ergonomis dengan meja dan kursi di dalam kamar kost"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Area Belajar &amp; AC 1/2 PK
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Dilengkapi AC Midea 1/2 PK, gorden, dan koneksi WiFi kawasan.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white">
                <SafeImage
                  src="/assets/images/interior-bath.jpg"
                  alt="Kamar mandi dalam modern dilengkapi water heater Ariston"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Kamar Mandi Dalam + Water Heater
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Closet duduk, shower set Onda, dan Water Heater Ariston 10L.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SIMULASI & KOMPARASI ROI */}
        <RoiSimulator
          selectedUnitId={selectedUnitId}
          onChangeUnitId={setSelectedUnitId}
          onConsultUnit={handleSelectForConsultation}
        />

        {/* 6. LEGALITAS, SITEPLAN & SPESIFIKASI TEKNIS */}
        <LegalAndSpecsSection />

        {/* 7. KONSULTASI & KONVERSI */}
        <ConsultationForm
          selectedUnitId={selectedUnitId}
          onChangeUnitId={setSelectedUnitId}
        />
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#0B1120] text-slate-400 border-t border-white/10 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-base font-bold text-white">
              Harmonia Student House Jatinangor
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Dikembangkan oleh Harmonia Group · Jl. Cikuda, Jatinangor, Kab.
              Sumedang, Jawa Barat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <a href="#lokasi" className="hover:text-white transition-colors">
              Lokasi
            </a>
            <a href="#unit" className="hover:text-white transition-colors">
              Pilihan Unit
            </a>
            <a href="#roi" className="hover:text-white transition-colors">
              Simulasi ROI
            </a>
            <a href="#legalitas" className="hover:text-white transition-colors">
              Legalitas &amp; Siteplan
            </a>
            <a
              href="/assets/aistudio/PK_HSHJ_Tahap_2_Revisi_2026_12_01_compressed_1a6f0ee9.pdf"
              download="Product-Knowledge-Harmonia-Student-House-Jatinangor-Tahap-2.pdf"
              className="text-[#F59E0B] hover:text-[#FBBF24] transition-colors"
            >
              Unduh Brosur PDF
            </a>
          </div>
        </div>
      </footer>

      {/* Unit Detail & Denah Modal */}
      <UnitDetailModal
        unit={activeUnitModal}
        onClose={() => setActiveUnitModal(null)}
        onSelectForSimulation={handleSelectForSimulation}
        onSelectForConsultation={handleSelectForConsultation}
      />
    </div>
  );
}
