import { useEffect, useState } from 'react';
import { CAFE_INFO } from '../data/cafeInfo';

type NavSection = 'top' | 'menu' | 'reservasi' | 'lokasi';

const NAV_LINKS: Array<{ id: NavSection; label: string; href: string; desktopOnly?: boolean }> = [
  { id: 'top', label: 'Beranda', href: '#top', desktopOnly: true },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'reservasi', label: 'Reservasi', href: '#reservasi' },
  { id: 'lokasi', label: 'Lokasi', href: '#lokasi' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('top');

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      const candidates: NavSection[] = ['lokasi', 'reservasi', 'menu', 'top'];
      for (const id of candidates) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          setActiveSection(id);
          return;
        }
      }
      setActiveSection('top');
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#E5D9CA] bg-[#FDFBF8]/90 shadow-[0_8px_28px_-16px_rgba(34,22,16,0.14)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#F3EBE0]/85 backdrop-blur-xs lg:bg-transparent lg:backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-2 focus:outline-none sm:gap-2.5">
          <img
            src={CAFE_INFO.logoPath}
            alt={`Logo ${CAFE_INFO.name}`}
            className="h-8 w-8 shrink-0 rounded-lg border border-[#E5D9CA] bg-[#FDFBF8] object-cover sm:h-9 sm:w-9"
          />
          <div className="min-w-0 leading-tight">
            <span className="block font-logo text-[11px] font-bold tracking-[0.1em] whitespace-nowrap text-[#221610] sm:text-sm sm:tracking-[0.15em]">
              LETTER HOUSE<span className="text-[#A86B3E]">.</span>
            </span>
            <span className="block text-[9px] font-medium tracking-[0.16em] text-[#6E5D52] sm:text-[10px] sm:tracking-[0.2em]">
              SOKARAJA
            </span>
          </div>
        </a>

        <nav aria-label="Navigasi utama" className="flex shrink-0 items-center gap-0.5 sm:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative rounded-lg px-2 py-2 text-[11px] font-medium transition-colors sm:px-3.5 sm:text-sm ${
                  link.desktopOnly ? 'hidden sm:inline-flex' : 'inline-flex'
                } flex-col items-center ${
                  isActive ? 'font-semibold text-[#221610]' : 'text-[#6E5D52] hover:text-[#221610]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-1 w-1 rounded-full bg-[#A86B3E] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
