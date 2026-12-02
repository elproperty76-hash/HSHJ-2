import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#lokasi', label: 'Lokasi' },
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#unit', label: 'Pilihan Unit' },
  { href: '#roi', label: 'Simulasi ROI' },
  { href: '#legalitas', label: 'Legalitas' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-sm"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-6 h-6 shrink-0 text-[#D97706]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 3C19.8 8.2 19.8 11.8 18 14.5C16.2 11.8 16.2 8.2 18 3Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M32.2 13.4C27.2 15.8 23.8 16.6 20.6 15.7C22.4 12.9 26.2 11.5 32.2 13.4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M26.8 30.1C22.7 26.2 20.8 23.2 20.4 19.8C23.6 20.6 26.4 23.6 26.8 30.1Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M9.2 30.1C9.6 23.6 12.4 20.6 15.6 19.8C15.2 23.2 13.3 26.2 9.2 30.1Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M3.8 13.4C9.8 11.5 13.6 12.9 15.4 15.7C12.2 16.6 8.8 15.8 3.8 13.4Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
          <span>Harmonia Student House</span>
        </a>

        {/* Zone 2: Clean Typography Nav Links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#D97706] decoration-2 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#konsultasi"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-offset-2"
          >
            Konsultasi Unit
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-3 text-sm font-medium text-slate-700 hover:text-[#0F172A] hover:bg-slate-50 rounded-lg"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#konsultasi"
              onClick={handleLinkClick}
              className="block w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#0F172A] rounded-lg"
            >
              Konsultasi Unit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
