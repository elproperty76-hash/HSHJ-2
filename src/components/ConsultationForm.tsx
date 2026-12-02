import { FormEvent, useState } from 'react';
import { CheckCircle2, FileDown, MessageSquare, ArrowRight } from 'lucide-react';
import { OCCUPANCY_EFFORTS, UNIT_TYPES } from '../data/harmoniaData';

interface ConsultationFormProps {
  selectedUnitId: string;
  onChangeUnitId: (unitId: string) => void;
}

type PaymentScheme = 'Cash Keras' | 'Cicilan Syariah Tanpa Riba';

const HARMONIA_WA_NUMBER = '6281533332611';

export function ConsultationForm({
  selectedUnitId,
  onChangeUnitId,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [paymentScheme, setPaymentScheme] = useState<PaymentScheme>(
    'Cicilan Syariah Tanpa Riba'
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    whatsapp?: string;
    email?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const selectedUnit =
    UNIT_TYPES.find((u) => u.id === selectedUnitId) ?? UNIT_TYPES[0];

  const validate = () => {
    const nextErrors: {
      fullName?: string;
      whatsapp?: string;
      email?: string;
    } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Masukkan nama lengkap Anda.';
    }

    const cleanedPhone = whatsapp.replace(/[\s\-()]/g, '');
    if (!/^(\+?62|0)[0-9]{8,13}$/.test(cleanedPhone)) {
      nextErrors.whatsapp =
        'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Format alamat email tidak valid.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const whatsappMessage = encodeURIComponent(
    `Halo Tim Harmonia Student House Jatinangor,\n\nSaya ingin berkonsultasi dan meminta pricelist lengkap:\n- Nama: ${fullName.trim()}\n- No. WhatsApp: ${whatsapp.trim()}${
      email.trim() ? `\n- Email: ${email.trim()}` : ''
    }\n- Unit Diminati: ${selectedUnit.blok} - Tipe ${selectedUnit.name} (${selectedUnit.priceLabel})\n- Skema Pembayaran: ${paymentScheme}${
      notes.trim() ? `\n- Catatan / Jadwal Survei: ${notes.trim()}` : ''
    }`
  );

  const whatsappUrl = `https://wa.me/${HARMONIA_WA_NUMBER}?text=${whatsappMessage}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <section
      id="konsultasi"
      className="py-20 sm:py-24 bg-[#0F172A] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Garansi Okupansi & Brochure Download */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <p className="text-xs font-medium text-[#F59E0B] tracking-wide">
              06. Jaminan Okupansi & Konsultasi Investasi
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight mt-2 text-balance">
              Garansi Okupansi 4+2 Tahun untuk Ketenangan Investasi
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-4">
              Perjalanan studi mahasiswa umumnya berlangsung 4 tahun masa studi
              normal hingga 6 tahun masa studi lanjutan. Harmonia merancang
              dukungan pemasaran aktif agar unit Anda terus terserap pasar
              sepanjang siklus akademik.
            </p>
          </div>

          <div className="space-y-5 border-t border-white/15 pt-6">
            <h3 className="text-sm font-semibold text-white">
              Upaya Pemenuhan Okupansi Pengelola
            </h3>
            <div className="space-y-4">
              {OCCUPANCY_EFFORTS.map((effort, idx) => (
                <div key={effort.title} className="flex items-start gap-4">
                  <span className="font-mono text-xs font-semibold text-[#F59E0B] mt-1 shrink-0">
                    0{idx + 1}.
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {effort.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
                      {effort.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/15 pt-6 flex flex-wrap items-center gap-4">
            <a
              href="/assets/aistudio/PK_HSHJ_Tahap_2_Revisi_2026_12_01_compressed_1a6f0ee9.pdf"
              download="Product-Knowledge-Harmonia-Student-House-Jatinangor-Tahap-2.pdf"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 text-sm font-semibold text-white border border-white/25 hover:bg-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <FileDown className="w-4 h-4 text-[#F59E0B]" />
              <span>Unduh Product Knowledge PDF (38 Hal.)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Lead Capture Form */}
        <div className="lg:col-span-6 bg-white text-[#111827] rounded-2xl p-6 sm:p-8 border border-slate-200">
          {submitted ? (
            <div className="py-6 space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0F172A]">
                    Permintaan Konsultasi Tercatat
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Terima kasih, <span className="font-semibold">{fullName}</span>.
                    Ringkasan unit{' '}
                    <span className="font-semibold">
                      {selectedUnit.blok} · Tipe {selectedUnit.name} (
                      {selectedUnit.priceLabel})
                    </span>{' '}
                    dengan skema <span className="font-semibold">{paymentScheme}</span>{' '}
                    telah siap untuk dikonsultasikan.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-500 block">Unit Pilihan</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">
                    {selectedUnit.blok} · {selectedUnit.name}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Estimasi ROI Total</span>
                  <span className="font-mono font-semibold text-[#B45309] mt-0.5 block tabular-nums">
                    {selectedUnit.roiTotalPercent.toString().replace('.', ',')}% / tahun
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Nomor WhatsApp</span>
                  <span className="font-mono font-semibold text-[#0F172A] mt-0.5 block">
                    {whatsapp}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">Skema Pembayaran</span>
                  <span className="font-semibold text-[#0F172A] mt-0.5 block">
                    {paymentScheme}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Buka WhatsApp (+62 815-3333-2611)</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Ubah Pilihan
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F172A]">
                  Jadwalkan Survei Lokasi & Dapatkan Pricelist
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Pilih unit yang diminati untuk mendapatkan rincian ketersediaan
                  kavling di siteplan dan jadwal survei Jl. Cikuda, Jatinangor.
                </p>
              </div>

              <div>
                <label
                  htmlFor="consult-unit"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Unit & Blok yang Diminati
                </label>
                <select
                  id="consult-unit"
                  value={selectedUnitId}
                  onChange={(e) => onChangeUnitId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-[#D97706]"
                >
                  {UNIT_TYPES.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.blok} — Tipe {unit.name} ({unit.priceLabel} · ROI
                      Total {unit.roiTotalPercent.toString().replace('.', ',')}%)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Ahmad Fauzi"
                  aria-invalid={Boolean(errors.fullName)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-[#D97706]"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="consult-wa"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nomor WhatsApp
                  </label>
                  <input
                    id="consult-wa"
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    aria-invalid={Boolean(errors.whatsapp)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 font-mono focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-[#D97706]"
                  />
                  {errors.whatsapp && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email (Opsional)
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-[#D97706]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferensi Skema Pembayaran Syariah
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(
                    [
                      'Cicilan Syariah Tanpa Riba',
                      'Cash Keras',
                    ] as PaymentScheme[]
                  ).map((scheme) => {
                    const active = paymentScheme === scheme;
                    return (
                      <button
                        key={scheme}
                        type="button"
                        onClick={() => setPaymentScheme(scheme)}
                        className={`px-3.5 py-2.5 text-xs font-semibold rounded-lg border text-left transition-colors duration-150 ${
                          active
                            ? 'bg-[#0F172A] text-white border-[#0F172A]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {scheme}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Pertanyaan atau Jadwal Survei (Opsional)
                </label>
                <input
                  id="consult-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: Ingin survei hari Sabtu & lihat kavling Blok D"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D97706] focus:border-[#D97706]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Kirim Permintaan Konsultasi & Pricelist</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-xs text-slate-500 text-center">
                Skema kepemilikan SHM langsung · Tanpa Riba, Tanpa KPR Bank,
                Tanpa Gharar.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
