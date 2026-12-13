import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryInfo,
  type MenuCategoryKey,
  type MenuItem,
} from '../data/menus';
import { MenuCard } from './MenuCard';

export type FilterTab = 'ALL' | MenuCategoryKey;

export interface ExternalMenuFilter {
  category: FilterTab;
  searchQuery: string;
  nonce: number;
}

interface MenuCatalogProps {
  externalFilter?: ExternalMenuFilter | null;
}

const CATEGORY_MAP = new Map<MenuCategoryKey, MenuCategoryInfo>(
  MENU_CATEGORIES.map((cat) => [cat.key, cat])
);

export function MenuCatalog({ externalFilter }: MenuCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterTab>('ALL');

  useEffect(() => {
    if (!externalFilter) return;
    setActiveCategory(externalFilter.category);
    setSearchQuery(externalFilter.searchQuery);
  }, [externalFilter]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: MENU_ITEMS.length };
    for (const cat of MENU_CATEGORIES) {
      counts[cat.key] = 0;
    }
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const catLabel = CATEGORY_MAP.get(item.category)?.label.toLowerCase() ?? '';
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        (item.description?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (item.subLabel?.toLowerCase().includes(normalizedQuery) ?? false) ||
        catLabel.includes(normalizedQuery)
      );
    });
  }, [activeCategory, searchQuery]);

  const groupedSections = useMemo(() => {
    if (activeCategory !== 'ALL' || searchQuery.trim() !== '') {
      return null;
    }
    const groups: Array<{ category: MenuCategoryInfo; items: MenuItem[] }> = [];
    for (const category of MENU_CATEGORIES) {
      const items = filteredItems.filter((item) => item.category === category.key);
      if (items.length > 0) {
        groups.push({ category, items });
      }
    }
    return groups;
  }, [activeCategory, filteredItems, searchQuery]);

  const activeCategoryInfo =
    activeCategory === 'ALL' ? undefined : CATEGORY_MAP.get(activeCategory);

  return (
    <section id="menu" className="scroll-mt-16 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-logo text-lg font-semibold tracking-[0.2em] text-[#221610] uppercase sm:text-2xl">
            Katalog Menu
          </h2>
          <div className="inline-flex w-fit items-center rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] px-3 py-1.5 text-xs font-medium text-[#6E5D52]">
            M: Medium · R: Regular · L: Large
          </div>
        </div>

        {/* Search + Category Filter Bar */}
        <div className="mt-6 space-y-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6E5D52]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu... (mis. Gula Aren, Matcha, Rice Bowl, Soto)"
              aria-label="Cari nama menu"
              className="w-full rounded-xl border border-[#E5D9CA] bg-[#FDFBF8] py-3 pr-10 pl-10 text-sm text-[#221610] placeholder:text-[#6E5D52]/70 focus:border-[#A86B3E] focus:ring-2 focus:ring-[#A86B3E]/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#6E5D52] hover:bg-[#EDE3D6] hover:text-[#221610]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* 9 Category Tabs + Semua */}
          <div
            className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            role="tablist"
            aria-label="Filter kategori menu"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ALL'}
              onClick={() => setActiveCategory('ALL')}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                activeCategory === 'ALL'
                  ? 'bg-[#221610] text-[#FDFBF8]'
                  : 'border border-[#E5D9CA] bg-[#FDFBF8] text-[#221610] hover:border-[#A86B3E]/60 hover:bg-[#EDE3D6]'
              }`}
            >
              Semua ({categoryCounts.ALL})
            </button>

            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.key)}
                  className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                    isActive
                      ? 'bg-[#8F542C] text-[#FDFBF8]'
                      : 'border border-[#E5D9CA] bg-[#FDFBF8] text-[#221610] hover:border-[#A86B3E]/60 hover:bg-[#EDE3D6]'
                  }`}
                >
                  {category.label} ({categoryCounts[category.key] ?? 0})
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        <div className="mt-7">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E5D9CA] bg-[#FDFBF8] p-8 text-center">
              <p className="font-display text-base font-semibold text-[#221610]">
                Menu tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-[#6E5D52]">
                Tidak ada menu yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('ALL');
                }}
                className="mt-4 cursor-pointer rounded-xl bg-[#221610] px-4 py-2 text-xs font-semibold text-[#FDFBF8] hover:bg-[#36241B]"
              >
                Tampilkan Semua Menu
              </button>
            </div>
          ) : groupedSections ? (
            <div className="space-y-10">
              {groupedSections.map(({ category, items }) => (
                <div key={category.key}>
                  <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5D9CA] pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-[#221610] sm:text-xl">
                        {category.label}
                      </h3>
                      <span className="rounded-full bg-[#EDE3D6] px-2.5 py-0.5 text-xs font-semibold text-[#8F542C]">
                        {items.length} menu
                      </span>
                    </div>
                    {category.note && (
                      <span className="text-xs text-[#6E5D52]">{category.note}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
                      <MenuCard key={item.id} item={item} categoryLabel={category.label} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              {activeCategoryInfo && (
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5D9CA] pb-2.5">
                  <h3 className="font-display text-lg font-bold text-[#221610]">
                    {activeCategoryInfo.label}
                  </h3>
                  {activeCategoryInfo.note && (
                    <span className="text-xs text-[#6E5D52]">{activeCategoryInfo.note}</span>
                  )}
                </div>
              )}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    categoryLabel={CATEGORY_MAP.get(item.category)?.label ?? item.category}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
