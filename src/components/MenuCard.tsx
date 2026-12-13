import { useState } from 'react';
import { formatRupiah, type MenuItem } from '../data/menus';

interface MenuCardProps {
  item: MenuItem;
  categoryLabel: string;
}

export function MenuCard({ item, categoryLabel }: MenuCardProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    () => item.variants[0]?.id ?? ''
  );

  const activeVariant =
    item.variants.find((v) => v.id === selectedVariantId) ?? item.variants[0];

  const hasMultipleVariants = item.variants.length > 1;

  return (
    <article
      className={`card-25d flex flex-col justify-between rounded-2xl border border-[#E5D9CA] bg-[#FDFBF8] p-4 shadow-[0_12px_28px_-20px_rgba(34,22,16,0.16)] hover:border-[#A86B3E]/60 hover:shadow-[0_18px_36px_-22px_rgba(34,22,16,0.24)] ${
        !item.isAvailable ? 'opacity-65' : ''
      }`}
    >
      <div>
        {/* Top Row: Category/Sub-label + Availability */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-[#F3EBE0] px-2 py-0.5 text-[11px] font-medium text-[#8F542C]">
              {categoryLabel}
            </span>
            {item.subLabel && (
              <span className="rounded-md border border-[#E5D9CA] bg-[#F7F1E8] px-2 py-0.5 text-[11px] font-medium text-[#221610]/80">
                {item.subLabel}
              </span>
            )}
          </div>

          {!item.isAvailable && (
            <span className="rounded-md bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
              Habis
            </span>
          )}
        </div>

        {/* Menu Name & Description */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-bold leading-snug text-[#221610]">
            {item.name}
          </h3>
          {activeVariant && (
            <span className="shrink-0 font-display text-base font-bold tabular-nums text-[#8F542C]">
              {formatRupiah(activeVariant.price)}
            </span>
          )}
        </div>

        {item.description && (
          <p className="mt-1.5 text-xs leading-relaxed text-[#6E5D52] sm:text-[13px]">
            {item.description}
          </p>
        )}
      </div>

      {/* Variant Selector */}
      <div className="mt-4 border-t border-[#F3EBE0] pt-3">
        {hasMultipleVariants ? (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-[#6E5D52]">Pilih Varian:</span>
            <div className="flex flex-wrap justify-end gap-1.5" role="group" aria-label={`Pilih varian ${item.name}`}>
              {item.variants.map((variant) => {
                const isSelected = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[34px] min-w-[40px] cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#221610] text-[#FDFBF8] shadow-xs'
                        : 'border border-[#E5D9CA] bg-[#F3EBE0]/75 text-[#221610] hover:border-[#A86B3E] hover:bg-[#EDE3D6]'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          activeVariant && (
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[#6E5D52]">Ukuran / Sajian</span>
              <span className="rounded-lg border border-[#E5D9CA] bg-[#F3EBE0]/75 px-2.5 py-1 text-xs font-medium text-[#221610]/85">
                {activeVariant.label}
              </span>
            </div>
          )
        )}
      </div>
    </article>
  );
}
