import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { DEALER_PHONE, DEALER_PHONE_TEL, type LanguageMode } from '../data/vehicles';

interface HeaderProps {
  language: LanguageMode;
}

export function Header({ language }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems =
    language === 'ta'
      ? [
          { href: '#offers', label: 'சலுகைகள்' },
          { href: '#vehicles', label: 'வாகனங்கள்' },
          { href: '#calculator', label: 'EMI கணக்கிடு' },
          { href: '#contact', label: 'தொடர்பு' },
        ]
      : [
          { href: '#offers', label: 'Offers' },
          { href: '#vehicles', label: 'Vehicles' },
          { href: '#calculator', label: 'EMI Calculator' },
          { href: '#contact', label: 'Contact' },
        ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#0B172A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] rounded"
        >
          VST Motors
        </a>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0052A5] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#0052A5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={DEALER_PHONE_TEL}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0052A5] hover:bg-[#003D7D] rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0052A5]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call {DEALER_PHONE}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052A5]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-base font-medium text-slate-800 hover:bg-slate-50 hover:text-[#0052A5] rounded-lg transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
