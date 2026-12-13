import { CAFE_INFO } from '../data/cafeInfo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F3EBE0]/10 bg-[#221610] py-7 text-[#F3EBE0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-3">
          <img
            src={CAFE_INFO.logoPath}
            alt={`Logo ${CAFE_INFO.name}`}
            className="h-9 w-9 rounded-lg border border-[#F3EBE0]/15 bg-[#FDFBF8] object-cover"
          />
          <p className="font-logo text-xs font-semibold tracking-[0.14em] text-[#FDFBF8] uppercase">
            {CAFE_INFO.name}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#F3EBE0]/75">
          <a
            href={CAFE_INFO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E2B78F]"
          >
            Instagram {CAFE_INFO.instagram.handle}
          </a>
          <span aria-hidden="true" className="text-[#F3EBE0]/30">
            ·
          </span>
          <a
            href={CAFE_INFO.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#E2B78F]"
          >
            TikTok {CAFE_INFO.tiktok.handle}
          </a>
        </div>

        <p className="text-xs text-[#F3EBE0]/60">
          &copy; {year} {CAFE_INFO.name}
        </p>
      </div>
    </footer>
  );
}
