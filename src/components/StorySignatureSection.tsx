import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { MenuCategoryKey } from '../data/menus';
import { Reveal } from './Reveal';

interface StorySignatureSectionProps {
  onSelectSignature?: (category: 'ALL' | MenuCategoryKey, searchQuery?: string) => void;
}

const SIGNATURES: Array<{
  tag: string;
  name: string;
  priceLabel: string;
  description: string;
  category: MenuCategoryKey;
  searchQuery: string;
}> = [
  {
    tag: 'Coffee Ice',
    name: 'Coffee Latte Gula Aren',
    priceLabel: 'Mulai Rp 14.000',
    description: 'Racikan espresso dan gula aren seimbang dalam ukuran M, R, dan L.',
    category: 'COFFEE_ICE',
    searchQuery: 'Gula Aren',
  },
  {
    tag: 'Signature Segar',
    name: 'Teler Letter',
    priceLabel: 'Mulai Rp 8.000',
    description: 'Es teler segar khas Letter House dengan pilihan ukuran M, R, dan L.',
    category: 'TELER_LETTER',
    searchQuery: '',
  },
  {
    tag: '4 Pilihan Saus',
    name: 'Rice Bowl',
    priceLabel: 'Rp 15.000',
    description: 'Sambal Matah, Blackpepper Teriyaki, Spicy Mayo, dan Calamary.',
    category: 'RICE_BOWL',
    searchQuery: '',
  },
];

export function StorySignatureSection({ onSelectSignature }: StorySignatureSectionProps) {
  return (
    <section aria-label="Signature Favorit Letter House">
      {/* Roasted Caramel Accent Strip */}
      <div className="relative overflow-hidden bg-[#8F542C] py-10 text-[#FDFBF8] sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-logo text-[11px] font-semibold tracking-[0.26em] text-[#FDFBF8]/85 uppercase">
                  SIGNATURE FAVORIT
                </p>
                <p className="mt-1 font-editorial text-xl italic text-[#FDFBF8] sm:text-2xl">
                  Pilihan paling dicari di Letter House
                </p>
              </div>
              <a
                href="#menu"
                onClick={() => onSelectSignature?.('ALL', '')}
                className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wider text-[#FDFBF8] uppercase transition-opacity hover:opacity-80"
              >
                <span>Lihat katalog lengkap</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {SIGNATURES.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 90}>
                <a
                  href="#menu"
                  onClick={() => onSelectSignature?.(item.category, item.searchQuery)}
                  className="card-25d group flex h-full flex-col justify-between rounded-2xl border border-[#FDFBF8]/20 bg-[#FDFBF8]/[0.12] p-4 shadow-sm hover:border-[#FDFBF8]/45 hover:bg-[#FDFBF8]/[0.18] sm:p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-[#FDFBF8]/25 bg-[#221610]/25 px-2.5 py-0.5 text-[11px] font-medium text-[#FDFBF8]">
                        {item.tag}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[#FDE6D2]">
                        {item.priceLabel}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-[#FDFBF8]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#FDFBF8]/85">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold tracking-wider text-[#FDE6D2] uppercase">
                    <span>Cek di menu</span>
                    <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
