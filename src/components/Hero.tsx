import { ArrowDown, ArrowRight, CalendarCheck, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E5D9CA] bg-gradient-to-b from-[#F3EBE0] via-[#F3EBE0] to-[#FDFBF8] lg:bg-none"
    >
      {/* Split-Tone 50/50 Canvas on Desktop (Warm Latte Left / Milk White Right) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:grid lg:grid-cols-2">
        <div className="bg-[#F3EBE0]" />
        <div className="bg-[#FDFBF8]" />
      </div>

      {/* Giant Faint Background Watermark ("Cof / fee") */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-4 hidden text-right font-display font-extrabold leading-[0.84] tracking-tight text-[#EDE3D6]/75 select-none lg:block lg:text-[clamp(6.5rem,13vw,12.5rem)]"
      >
        <span className="block">Cof</span>
        <span className="block">fee</span>
      </div>

      {/* Main 3-Column Asymmetric Composition */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Display Headline, Micro-Story & Split-Tone CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            {/* Eyebrow + Headline */}
            <div className="hero-stagger hero-delay-1">
              <p className="font-logo text-[11px] font-semibold tracking-[0.22em] text-[#8F542C] uppercase">
                SOKARAJA · COFFEE &amp; SPACE
              </p>
              <h1 className="mt-2 font-logo text-4xl leading-[1.02] font-bold tracking-[0.08em] text-[#221610] uppercase sm:text-5xl lg:text-[54px]">
                <span className="block">LETTER</span>
                <span className="block">HOUSE</span>
              </h1>
            </div>

            {/* Editorial Italic Tagline & Micro-Story */}
            <div className="hero-stagger hero-delay-3 mt-3 max-w-md">
              <p className="font-editorial text-base italic text-[#6E5D52] sm:text-lg">
                A little cup of happiness — kopi hangat &amp; santai setiap hari.
              </p>

              <div className="mt-5 border-l-2 border-[#A86B3E]/55 pl-3.5 text-left">
                <p className="font-logo text-[11px] font-bold tracking-[0.18em] text-[#221610] uppercase">
                  FRESHLY CRAFTED DAILY
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D52] sm:text-sm">
                  46 pilihan kopi susu, minuman segar, rice bowl, dan seri cheese hangat. Buka setiap
                  hari pukul 07.00–22.00 WIB.
                </p>
              </div>
            </div>

            {/* Split-Tone Primary CTA + Secondary CTA */}
            <div className="hero-stagger hero-delay-4 mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a
                href="#menu"
                className="group inline-flex min-h-[48px] items-stretch overflow-hidden rounded-xl bg-[#221610] text-xs font-semibold tracking-[0.16em] text-[#FDFBF8] uppercase shadow-[0_14px_28px_-14px_rgba(34,22,16,0.55)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
              >
                <span className="flex flex-1 items-center justify-center px-5 py-3">
                  LIHAT MENU
                </span>
                <span className="flex w-12 shrink-0 items-center justify-center bg-[#A86B3E] text-[#FDFBF8] transition-colors group-hover:bg-[#8F542C]">
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </a>

              <a
                href="#reservasi"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#221610]/20 bg-[#FDFBF8]/90 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#221610] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A86B3E] hover:bg-[#FDFBF8] active:scale-[0.99]"
              >
                <CalendarCheck className="h-4 w-4 text-[#8F542C]" />
                <span>RESERVASI MEJA</span>
              </a>
            </div>
          </div>

          {/* Center Column: Floating 2.5D Iced Coffee Centerpiece */}
          <div className="hero-stagger hero-delay-3 relative flex justify-center lg:col-span-4">
            <div className="hero-float relative mx-auto w-full max-w-[268px] sm:max-w-[305px] lg:max-w-[330px]">
              {/* Soft warm shadow glow behind card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[36px] bg-[#A86B3E]/15 blur-2xl"
              />

              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] border-4 border-[#FDFBF8] bg-[#EDE3D6] shadow-[0_28px_56px_-18px_rgba(34,22,16,0.34)]">
                <picture>
                  <source srcSet="/images/hero-letter-house.webp" type="image/webp" />
                  <img
                    src="/images/hero-letter-house.jpg"
                    alt="Iced Coffee Latte Letter House Cafe"
                    width={960}
                    height={1280}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-center"
                  />
                </picture>

                {/* Subtle inset editorial pill inside card bounds (never overflows 375px) */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#FDFBF8]/30 bg-[#221610]/75 px-3 py-1 text-[10px] font-medium tracking-wider text-[#FDFBF8] backdrop-blur-xs">
                    07.00 – 22.00 WIB
                  </span>
                  <span className="rounded-full border border-[#FDFBF8]/30 bg-[#FDFBF8]/88 px-3 py-1 text-[10px] font-semibold text-[#221610] backdrop-blur-xs">
                    Indoor &amp; Outdoor
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Sidebar, Vertical Indicator & Social Icons */}
          <div className="hero-stagger hero-delay-5 flex flex-col items-center justify-between gap-6 text-center lg:col-span-3 lg:items-end lg:self-stretch lg:py-4 lg:text-right">
            {/* Desktop Vertical Section Indicator (01) */}
            <div aria-hidden="true" className="hidden flex-col items-center gap-2 lg:flex">
              <span className="font-logo text-[11px] font-semibold tracking-[0.2em] text-[#221610]">
                01
              </span>
              <span className="h-8 w-px bg-[#221610]/25" />
              <span className="h-2 w-2 rounded-full bg-[#A86B3E]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#221610]/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#221610]/20" />
            </div>

            {/* Micro-Editorial Blurb + Circular Scroll Cue */}
            <div className="flex flex-col items-center gap-3 lg:items-end">
              <div className="max-w-xs">
                <p className="font-logo text-[11px] font-bold tracking-[0.18em] text-[#221610] uppercase">
                  RAGAM RASA &amp; RUANG
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6E5D52]">
                  Dari es kopi susu gula aren hingga sajian cheese hangat di Sokaraja, Banyumas.
                </p>
              </div>

              <a
                href="#menu"
                aria-label="Jelajahi Katalog Menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#221610]/20 bg-[#FDFBF8] text-[#221610] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A86B3E] hover:bg-[#A86B3E] hover:text-[#FDFBF8]"
              >
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>

            {/* Minimalist Social + Maps Icon Row */}
            <div className="flex items-center gap-2.5">
              <a
                href={CAFE_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${CAFE_INFO.instagram.handle}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D9CA] bg-[#FDFBF8] text-[#221610] transition-colors hover:border-[#A86B3E] hover:text-[#8F542C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={CAFE_INFO.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${CAFE_INFO.tiktok.handle}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D9CA] bg-[#FDFBF8] text-[#221610] transition-colors hover:border-[#A86B3E] hover:text-[#8F542C]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Letter House Cafe"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5D9CA] bg-[#FDFBF8] text-[#221610] transition-colors hover:border-[#A86B3E] hover:text-[#8F542C]"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
