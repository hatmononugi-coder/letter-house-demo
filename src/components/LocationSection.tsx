import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

export function LocationSection() {
  return (
    <section
      id="lokasi"
      className="scroll-mt-16 border-t border-[#E5D9CA] bg-[#F7F1E8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="font-logo text-lg font-semibold tracking-[0.2em] text-[#221610] uppercase sm:text-2xl">
            Lokasi &amp; Media Sosial
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Google Maps Embed */}
          <div className="overflow-hidden rounded-3xl border border-[#E5D9CA] bg-[#FDFBF8] shadow-sm lg:col-span-7">
            <iframe
              title={`Peta Lokasi ${CAFE_INFO.name} Sokaraja`}
              src={CAFE_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] h-full min-h-[280px] w-full border-0 sm:aspect-[16/10]"
            />
          </div>

          {/* Info & Social Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E5D9CA] bg-[#FDFBF8] p-6 shadow-sm lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#F3EBE0] p-2.5 text-[#8F542C]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#221610]">Alamat Lengkap</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E5D52]">
                    {CAFE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[#F3EBE0] p-2.5 text-[#8F542C]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#221610]">Jam Operasional</h3>
                  <p className="mt-1 text-sm text-[#6E5D52]">{CAFE_INFO.openHoursLabel}</p>
                </div>
              </div>

              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] w-full items-stretch overflow-hidden rounded-xl bg-[#221610] text-sm font-semibold text-[#FDFBF8] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
              >
                <span className="flex flex-1 items-center justify-center px-5 py-3">
                  Buka di Google Maps
                </span>
                <span className="flex w-12 shrink-0 items-center justify-center bg-[#A86B3E] text-[#FDFBF8] transition-colors group-hover:bg-[#8F542C]">
                  <ExternalLink className="h-4 w-4" />
                </span>
              </a>
            </div>

            <div className="mt-6 border-t border-[#E5D9CA] pt-5">
              <p className="mb-3 text-xs font-semibold tracking-wider text-[#6E5D52] uppercase">
                Ikuti Kami
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={CAFE_INFO.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5D9CA] bg-[#F3EBE0]/70 px-4 py-2.5 text-xs font-semibold text-[#221610] transition-colors hover:border-[#A86B3E] hover:bg-[#EDE3D6]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 text-[#8F542C]"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{CAFE_INFO.instagram.handle}</span>
                </a>

                <a
                  href={CAFE_INFO.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5D9CA] bg-[#F3EBE0]/70 px-4 py-2.5 text-xs font-semibold text-[#221610] transition-colors hover:border-[#A86B3E] hover:bg-[#EDE3D6]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-4 w-4 text-[#8F542C]"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                  <span>{CAFE_INFO.tiktok.handle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
