import { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import {
  BUILDING_SPECS,
  INTERIOR_SPECS,
  UNIT_TYPES,
} from '../data/harmoniaData';
import { SafeImage } from './SafeImage';

type SpecTab = 'legalitas' | 'siteplan' | 'bangunan' | 'interior';

export function LegalAndSpecsSection() {
  const [activeTab, setActiveTab] = useState<SpecTab>('legalitas');
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  return (
    <section id="legalitas" className="py-20 sm:py-24 bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#B45309] tracking-wide">
              05. Transparansi Legalitas, Siteplan & Spesifikasi Teknis
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2 text-balance">
              Bukti Kepemilikan SHM, Pengurusan PBG & Kualitas Material Terukur
            </h2>
          </div>

          {/* Interactive Tab Bar */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto">
            {(
              [
                { id: 'legalitas', label: 'Legalitas SHM & PBG' },
                { id: 'siteplan', label: 'Siteplan Kawasan' },
                { id: 'bangunan', label: 'Spek Bangunan' },
                { id: 'interior', label: 'Spek Interior' },
              ] as { id: SpecTab; label: string }[]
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
        </div>

        {/* Tab 1: Legalitas SHM & PBG */}
        {activeTab === 'legalitas' && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-slate-500">
                      Kepemilikan Tanah · 6 Dokumen Sertifikat
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                      Legalitas Sudah Sertifikat Hak Milik (SHM)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        src: '/assets/images/legal-shm.jpg',
                        title: 'Bukti 6 Sertifikat Hak Milik (SHM) Harmonia Jatinangor',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Perbesar</span>
                  </button>
                </div>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Bukti legalitas tanah ditampilkan secara transparan sebagai
                  komitmen Harmonia memastikan aset memiliki dasar hukum yang
                  jelas dan dapat dipertanggungjawabkan.
                </p>
              </div>

              <div className="mt-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src="/assets/images/legal-shm.jpg"
                  alt="6 Dokumen Sertifikat Hak Milik (SHM) Harmonia Student House Jatinangor"
                  className="w-full h-[320px] sm:h-[380px] object-contain bg-slate-900/5"
                  onClick={() =>
                    setZoomedImage({
                      src: '/assets/images/legal-shm.jpg',
                      title: 'Bukti 6 Sertifikat Hak Milik (SHM) Harmonia Jatinangor',
                    })
                  }
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-medium text-slate-500">
                      DPMPTSP Kab. Sumedang · No. PTSP26081930756
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                      Proses Persetujuan Bangunan Gedung (PBG)
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        src: '/assets/images/legal-pbg.jpg',
                        title: 'Tanda Penerimaan Berkas PBG DPMPTSP Kab. Sumedang',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Perbesar</span>
                  </button>
                </div>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Pengajuan Rekomendasi PBG tertanggal 28-09-2026 dengan status
                  verifikasi data dan kelengkapan berkas telah diverifikasi.
                </p>
              </div>

              <div className="mt-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <SafeImage
                  src="/assets/images/legal-pbg.jpg"
                  alt="Resi Penerimaan Berkas PBG DPMPTSP Kabupaten Sumedang"
                  className="w-full h-[320px] sm:h-[380px] object-contain bg-slate-900/5"
                  onClick={() =>
                    setZoomedImage({
                      src: '/assets/images/legal-pbg.jpg',
                      title: 'Tanda Penerimaan Berkas PBG DPMPTSP Kab. Sumedang',
                    })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Siteplan Kawasan */}
        {activeTab === 'siteplan' && (
          <div id="siteplan" className="mt-10 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  Siteplan Ekspansi Tahap 2 — Jl. Cikuda, Jatinangor
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Dilengkapi One Gate System, Halte Shuttle Bus, Area Masjid,
                  Taman, serta area Parkir Mobil & Parkir Motor terpisah.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setZoomedImage({
                    src: '/assets/images/siteplan-map.jpg',
                    title: 'Siteplan Kawasan Harmonia Student House Jatinangor',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start"
              >
                <ZoomIn className="w-4 h-4" />
                <span>Perbesar Siteplan</span>
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <SafeImage
                src="/assets/images/siteplan-map.jpg"
                alt="Siteplan lengkap Harmonia Student House Jatinangor Blok A hingga Blok H"
                className="w-full h-auto max-h-[540px] object-contain bg-white"
                onClick={() =>
                  setZoomedImage({
                    src: '/assets/images/siteplan-map.jpg',
                    title: 'Siteplan Kawasan Harmonia Student House Jatinangor',
                  })
                }
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200">
              {UNIT_TYPES.map((unit) => (
                <div key={unit.id} className="text-sm">
                  <div className="font-semibold text-[#0F172A]">
                    {unit.blok} · {unit.name}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                    {unit.totalUnits} Unit · {unit.subtitle}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Spesifikasi Bangunan */}
        {activeTab === 'bangunan' && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUILDING_SPECS.map((group, idx) => (
              <div
                key={group.category}
                className="bg-white rounded-2xl border border-slate-200 p-6"
              >
                <div className="flex items-baseline gap-2.5 border-b border-slate-200 pb-3 mb-4">
                  <span className="font-mono text-xs font-semibold text-[#B45309]">
                    0{idx + 1}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {group.category}
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Spesifikasi Interior */}
        {activeTab === 'interior' && (
          <div className="mt-10 bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Kelengkapan Interior Full Furnished per Kamar
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Seluruh unit siap huni dengan perlengkapan furniture dan
                  elektronik standar mahasiswa.
                </p>
              </div>
              <span className="text-xs text-slate-500">
                *Smart TV 32&quot; khusus Blok B &amp; C
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-6">No.</th>
                    <th className="py-3 px-6">Item Kelengkapan</th>
                    <th className="py-3 px-6">Dimensi / Kapasitas</th>
                    <th className="py-3 px-6">Spesifikasi Material / Merek</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {INTERIOR_SPECS.map((row, idx) => (
                    <tr key={row.item} className="hover:bg-slate-50/70">
                      <td className="py-3 px-6 font-mono text-xs text-slate-500 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3 px-6 font-semibold text-[#0F172A]">
                        {row.item}
                      </td>
                      <td className="py-3 px-6 font-mono text-xs text-slate-700 tabular-nums">
                        {row.dimension}
                      </td>
                      <td className="py-3 px-6 text-slate-600">{row.spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Document / Siteplan Zoom Lightbox */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.title}
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <h4 className="font-display text-sm sm:text-base font-bold text-[#0F172A] truncate">
                {zoomedImage.title}
              </h4>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label="Tutup tampilan perbesar"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-100 flex justify-center max-h-[82vh] overflow-auto">
              <SafeImage
                src={zoomedImage.src}
                alt={zoomedImage.title}
                className="max-h-[76vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
