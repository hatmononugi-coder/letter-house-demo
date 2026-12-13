export type MenuCategoryKey =
  | 'COFFEE_ICE'
  | 'COFFEE_HOT'
  | 'NON_COFFEE'
  | 'TELER_LETTER'
  | 'OTHER_DRINKS'
  | 'RICE_BOWL'
  | 'BREAKFAST_LUNCH'
  | 'SNACK'
  | 'OTHER_FOOD';

export interface MenuCategoryInfo {
  key: MenuCategoryKey;
  label: string;
  group: 'MINUMAN' | 'MAKANAN';
  note?: string;
}

export interface MenuVariant {
  id: string;
  label: string;
  price: number;
  isAvailable: boolean;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryKey;
  subLabel?: string;
  description: string | null;
  isAvailable: boolean;
  sortOrder: number;
  variants: MenuVariant[];
}

export const MENU_CATEGORIES: MenuCategoryInfo[] = [
  { key: 'COFFEE_ICE', label: 'Coffee Ice', group: 'MINUMAN', note: 'M: Medium · R: Regular · L: Large' },
  { key: 'COFFEE_HOT', label: 'Coffee Hot', group: 'MINUMAN', note: 'Ukuran Regular' },
  { key: 'NON_COFFEE', label: 'Non Coffee', group: 'MINUMAN', note: 'M: Medium · R: Regular · L: Large' },
  { key: 'TELER_LETTER', label: 'Teler Letter', group: 'MINUMAN', note: 'M: Medium · R: Regular · L: Large' },
  { key: 'OTHER_DRINKS', label: 'Minuman Lain', group: 'MINUMAN', note: 'Tersedia pilihan Ice / Hot' },
  { key: 'RICE_BOWL', label: 'Rice Bowl', group: 'MAKANAN' },
  { key: 'BREAKFAST_LUNCH', label: 'Breakfast & Lunch', group: 'MAKANAN' },
  { key: 'SNACK', label: 'Snack & Cheese', group: 'MAKANAN', note: 'Termasuk seri Cheese' },
  { key: 'OTHER_FOOD', label: 'Makanan Lain', group: 'MAKANAN' },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const MENU_ITEMS: MenuItem[] = [
  // ── COFFEE ICE (10 item) ────────────────────────────────────────────────────
  {
    id: 'coffee-ice-latte',
    name: 'Coffee Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 1,
    variants: [
      { id: 'coffee-ice-latte-m', label: 'M', price: 13000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-latte-r', label: 'R', price: 18000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-latte-l', label: 'L', price: 23000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-gula-aren',
    name: 'Coffee Latte Gula Aren',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 2,
    variants: [
      { id: 'coffee-ice-gula-aren-m', label: 'M', price: 14000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-gula-aren-r', label: 'R', price: 19000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-gula-aren-l', label: 'L', price: 24000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-butterscotch',
    name: 'Butterscotch Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 3,
    variants: [
      { id: 'coffee-ice-butterscotch-m', label: 'M', price: 20000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-butterscotch-r', label: 'R', price: 28000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-butterscotch-l', label: 'L', price: 36000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-banana',
    name: 'Banana Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 4,
    variants: [
      { id: 'coffee-ice-banana-m', label: 'M', price: 15000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-banana-r', label: 'R', price: 22000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-banana-l', label: 'L', price: 29000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-vanilla',
    name: 'Vanilla Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 5,
    variants: [
      { id: 'coffee-ice-vanilla-m', label: 'M', price: 15000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-vanilla-r', label: 'R', price: 22000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-vanilla-l', label: 'L', price: 29000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-hazelnut',
    name: 'Hazelnut Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 6,
    variants: [
      { id: 'coffee-ice-hazelnut-m', label: 'M', price: 15000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-hazelnut-r', label: 'R', price: 22000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-hazelnut-l', label: 'L', price: 29000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-caramel',
    name: 'Caramel Latte',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 7,
    variants: [
      { id: 'coffee-ice-caramel-m', label: 'M', price: 15000, isAvailable: true, sortOrder: 1 },
      { id: 'coffee-ice-caramel-r', label: 'R', price: 22000, isAvailable: true, sortOrder: 2 },
      { id: 'coffee-ice-caramel-l', label: 'L', price: 29000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'coffee-ice-orange-montblanc',
    name: 'Orange Montblanc Coffee',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 8,
    variants: [
      { id: 'coffee-ice-orange-montblanc-r', label: 'Regular', price: 27000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-ice-cranberry-montblanc',
    name: 'Cranberry Montblanc Coffee',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 9,
    variants: [
      { id: 'coffee-ice-cranberry-montblanc-r', label: 'Regular', price: 27000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-ice-cranberrycano',
    name: 'Cranberrycano',
    category: 'COFFEE_ICE',
    description: null,
    isAvailable: true,
    sortOrder: 10,
    variants: [
      { id: 'coffee-ice-cranberrycano-r', label: 'Regular', price: 19000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── COFFEE HOT (7 item) ─────────────────────────────────────────────────────
  {
    id: 'coffee-hot-latte',
    name: 'Coffee Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 11,
    variants: [
      { id: 'coffee-hot-latte-r', label: 'Regular', price: 19000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-gula-aren',
    name: 'Coffee Latte Gula Aren',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 12,
    variants: [
      { id: 'coffee-hot-gula-aren-r', label: 'Regular', price: 20000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-butterscotch',
    name: 'Butterscotch Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 13,
    variants: [
      { id: 'coffee-hot-butterscotch-r', label: 'Regular', price: 22000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-banana',
    name: 'Banana Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 14,
    variants: [
      { id: 'coffee-hot-banana-r', label: 'Regular', price: 22000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-vanilla',
    name: 'Vanilla Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 15,
    variants: [
      { id: 'coffee-hot-vanilla-r', label: 'Regular', price: 22000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-hazelnut',
    name: 'Hazelnut Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 16,
    variants: [
      { id: 'coffee-hot-hazelnut-r', label: 'Regular', price: 22000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'coffee-hot-caramel',
    name: 'Caramel Latte',
    category: 'COFFEE_HOT',
    description: null,
    isAvailable: true,
    sortOrder: 17,
    variants: [
      { id: 'coffee-hot-caramel-r', label: 'Regular', price: 22000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── NON COFFEE (5 item) ─────────────────────────────────────────────────────
  {
    id: 'non-coffee-chocolate',
    name: 'Chocolate',
    category: 'NON_COFFEE',
    description: null,
    isAvailable: true,
    sortOrder: 18,
    variants: [
      { id: 'non-coffee-chocolate-m', label: 'M', price: 13000, isAvailable: true, sortOrder: 1 },
      { id: 'non-coffee-chocolate-r', label: 'R', price: 18000, isAvailable: true, sortOrder: 2 },
      { id: 'non-coffee-chocolate-l', label: 'L', price: 23000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'non-coffee-creamy-matcha',
    name: 'Creamy Matcha Latte',
    category: 'NON_COFFEE',
    description: null,
    isAvailable: true,
    sortOrder: 19,
    variants: [
      { id: 'non-coffee-creamy-matcha-m', label: 'M', price: 15000, isAvailable: true, sortOrder: 1 },
      { id: 'non-coffee-creamy-matcha-r', label: 'R', price: 20000, isAvailable: true, sortOrder: 2 },
      { id: 'non-coffee-creamy-matcha-l', label: 'L', price: 25000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'non-coffee-rich-matcha',
    name: 'Rich Matcha',
    category: 'NON_COFFEE',
    description: null,
    isAvailable: true,
    sortOrder: 20,
    variants: [
      { id: 'non-coffee-rich-matcha-m', label: 'M', price: 13000, isAvailable: true, sortOrder: 1 },
      { id: 'non-coffee-rich-matcha-r', label: 'R', price: 18000, isAvailable: true, sortOrder: 2 },
      { id: 'non-coffee-rich-matcha-l', label: 'L', price: 23000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'non-coffee-redvelvet',
    name: 'Redvelvet',
    category: 'NON_COFFEE',
    description: null,
    isAvailable: true,
    sortOrder: 21,
    variants: [
      { id: 'non-coffee-redvelvet-m', label: 'M', price: 13000, isAvailable: true, sortOrder: 1 },
      { id: 'non-coffee-redvelvet-r', label: 'R', price: 18000, isAvailable: true, sortOrder: 2 },
      { id: 'non-coffee-redvelvet-l', label: 'L', price: 23000, isAvailable: true, sortOrder: 3 },
    ],
  },
  {
    id: 'non-coffee-thai-tea',
    name: 'Thai Tea',
    category: 'NON_COFFEE',
    description: null,
    isAvailable: true,
    sortOrder: 22,
    variants: [
      { id: 'non-coffee-thai-tea-m', label: 'M', price: 12000, isAvailable: true, sortOrder: 1 },
      { id: 'non-coffee-thai-tea-r', label: 'R', price: 17000, isAvailable: true, sortOrder: 2 },
      { id: 'non-coffee-thai-tea-l', label: 'L', price: 22000, isAvailable: true, sortOrder: 3 },
    ],
  },

  // ── TELER LETTER (1 item) ───────────────────────────────────────────────────
  {
    id: 'teler-ice-original',
    name: 'Teler Ice Original',
    category: 'TELER_LETTER',
    description: null,
    isAvailable: true,
    sortOrder: 23,
    variants: [
      { id: 'teler-ice-original-m', label: 'M', price: 8000, isAvailable: true, sortOrder: 1 },
      { id: 'teler-ice-original-r', label: 'R', price: 12000, isAvailable: true, sortOrder: 2 },
      { id: 'teler-ice-original-l', label: 'L', price: 15000, isAvailable: true, sortOrder: 3 },
    ],
  },

  // ── OTHER DRINKS (5 item) ───────────────────────────────────────────────────
  {
    id: 'other-sweet-tea',
    name: 'Sweet Tea',
    category: 'OTHER_DRINKS',
    description: null,
    isAvailable: true,
    sortOrder: 24,
    variants: [
      { id: 'other-sweet-tea-ice', label: 'Ice', price: 6000, isAvailable: true, sortOrder: 1 },
      { id: 'other-sweet-tea-hot', label: 'Hot', price: 5000, isAvailable: true, sortOrder: 2 },
    ],
  },
  {
    id: 'other-no-sugar-tea',
    name: 'No Sugar Tea',
    category: 'OTHER_DRINKS',
    description: null,
    isAvailable: true,
    sortOrder: 25,
    variants: [
      { id: 'other-no-sugar-tea-ice', label: 'Ice', price: 5000, isAvailable: true, sortOrder: 1 },
      { id: 'other-no-sugar-tea-hot', label: 'Hot', price: 4000, isAvailable: true, sortOrder: 2 },
    ],
  },
  {
    id: 'other-orange',
    name: 'Orange',
    category: 'OTHER_DRINKS',
    description: null,
    isAvailable: true,
    sortOrder: 26,
    variants: [
      { id: 'other-orange-ice', label: 'Ice', price: 8000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'other-mineral-water',
    name: 'Mineral Water',
    category: 'OTHER_DRINKS',
    description: null,
    isAvailable: true,
    sortOrder: 27,
    variants: [
      { id: 'other-mineral-water-r', label: 'Regular', price: 4000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'other-coffee-beer',
    name: 'Coffee Beer',
    category: 'OTHER_DRINKS',
    description: null,
    isAvailable: true,
    sortOrder: 28,
    variants: [
      { id: 'other-coffee-beer-ice', label: 'Ice', price: 18000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── RICE BOWL (4 item) ──────────────────────────────────────────────────────
  {
    id: 'rice-bowl-sambal-matah',
    name: 'Rice Bowl Sambal Matah',
    category: 'RICE_BOWL',
    description: 'Nasi dan ayam pop di atasnya sambal matah yang cukup pedas',
    isAvailable: true,
    sortOrder: 29,
    variants: [
      { id: 'rice-bowl-sambal-matah-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'rice-bowl-blackpepper-teriyaki',
    name: 'Rice Bowl Blackpepper Teriyaki',
    category: 'RICE_BOWL',
    description: 'Nasi dan ayam pop di atasnya saos lada dan teriyaki, rasanya cenderung gurih (asin)',
    isAvailable: true,
    sortOrder: 30,
    variants: [
      { id: 'rice-bowl-blackpepper-teriyaki-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'rice-bowl-spicy-mayo',
    name: 'Rice Bowl Spicy Mayo',
    category: 'RICE_BOWL',
    description: 'Nasi dan ayam pop di atasnya saos pedas dan mayonais',
    isAvailable: true,
    sortOrder: 31,
    variants: [
      { id: 'rice-bowl-spicy-mayo-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'rice-bowl-calamary',
    name: 'Rice Bowl Calamary',
    category: 'RICE_BOWL',
    description: 'Nasi dan cumi pakai sambal daun kemangi, dengan tingkat kepedasan sedang',
    isAvailable: true,
    sortOrder: 32,
    variants: [
      { id: 'rice-bowl-calamary-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── BREAKFAST & LUNCH (2 item) ──────────────────────────────────────────────
  {
    id: 'breakfast-soto-kwali',
    name: 'Soto Kwali',
    category: 'BREAKFAST_LUNCH',
    description: 'Soto kuah bening gurih isi nasi, bihun, toge, ayam suwir, dan perasan jeruk nipis',
    isAvailable: true,
    sortOrder: 33,
    variants: [
      { id: 'breakfast-soto-kwali-p', label: 'Porsi', price: 10000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'breakfast-sate-all-varian',
    name: 'Sate All Varian',
    category: 'BREAKFAST_LUNCH',
    description: 'Pilihan aneka sate pendamping Soto Kwali',
    isAvailable: true,
    sortOrder: 34,
    variants: [
      { id: 'breakfast-sate-all-varian-p', label: 'Porsi', price: 3000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── SNACK & CHEESE SERIES (9 item) ──────────────────────────────────────────
  {
    id: 'snack-french-fries',
    name: 'French Fries',
    category: 'SNACK',
    description: 'Kentang goreng dengan cocolan saos pedas',
    isAvailable: true,
    sortOrder: 35,
    variants: [
      { id: 'snack-french-fries-p', label: 'Porsi', price: 10000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'snack-banana-crispy',
    name: 'Banana Crispy',
    category: 'SNACK',
    description: 'Pisang dengan tepung panir dan topping keju susu yang asin manis',
    isAvailable: true,
    sortOrder: 36,
    variants: [
      { id: 'snack-banana-crispy-p', label: 'Porsi', price: 10000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'snack-dimsum',
    name: 'Dimsum',
    category: 'SNACK',
    description: 'Siomay kukus ayam dengan saos endul',
    isAvailable: true,
    sortOrder: 37,
    variants: [
      { id: 'snack-dimsum-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'snack-mix-platter',
    name: 'Mix Platter',
    category: 'SNACK',
    description: 'Sajian cemilan isi kentang goreng, sosis, nugget, dan keripik jagung',
    isAvailable: true,
    sortOrder: 38,
    variants: [
      { id: 'snack-mix-platter-p', label: 'Porsi', price: 20000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'cheese-mac-n-cheese',
    name: "Mac N' Cheese",
    category: 'SNACK',
    subLabel: 'Cheese Series',
    description: 'Makaroni dengan saos keju yang gurih lumer tidak terlalu asin di mulut',
    isAvailable: true,
    sortOrder: 39,
    variants: [
      { id: 'cheese-mac-n-cheese-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'cheese-fries',
    name: 'Cheese Fries',
    category: 'SNACK',
    subLabel: 'Cheese Series',
    description: 'Sajian kentang goreng fresh dengan saos keju yang gurih lumer di mulut',
    isAvailable: true,
    sortOrder: 40,
    variants: [
      { id: 'cheese-fries-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'cheese-mac-n-cheese-chicken',
    name: "Mac N' Cheese + Chicken",
    category: 'SNACK',
    subLabel: 'Cheese Series',
    description: 'Makaroni dan ayam krispy dibalut saos keju dan saos pedas',
    isAvailable: true,
    sortOrder: 41,
    variants: [
      { id: 'cheese-mac-n-cheese-chicken-p', label: 'Porsi', price: 20000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'cheese-fries-chicken',
    name: 'Cheese Fries + Chicken',
    category: 'SNACK',
    subLabel: 'Cheese Series',
    description: 'Kentang goreng dibalut saos keju, saos pedas, dan ayam krispy',
    isAvailable: true,
    sortOrder: 42,
    variants: [
      { id: 'cheese-fries-chicken-p', label: 'Porsi', price: 20000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'cheese-mac-fries-chicken',
    name: "Mac N' Cheese + Cheese Fries + Chicken",
    category: 'SNACK',
    subLabel: 'Cheese Series',
    description: 'Sajian makaroni, kentang goreng, dan ayam krispy dibalut saos keju dan saos pedas',
    isAvailable: true,
    sortOrder: 43,
    variants: [
      { id: 'cheese-mac-fries-chicken-p', label: 'Porsi', price: 20000, isAvailable: true, sortOrder: 1 },
    ],
  },

  // ── OTHER FOOD (3 item) ─────────────────────────────────────────────────────
  {
    id: 'other-food-bakso-goreng',
    name: 'Bakso Goreng',
    category: 'OTHER_FOOD',
    description: 'Bakso goreng ikan tengiri pake saos pedas dan mayonais',
    isAvailable: true,
    sortOrder: 44,
    variants: [
      { id: 'other-food-bakso-goreng-p', label: 'Porsi', price: 12000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'other-food-bakso-aci',
    name: 'Bakso Aci',
    category: 'OTHER_FOOD',
    description: 'Bakso aci isian tulang nyakreuk yang gurih dengan tingkat kepedasan/asin sesuai selera',
    isAvailable: true,
    sortOrder: 45,
    variants: [
      { id: 'other-food-bakso-aci-p', label: 'Porsi', price: 15000, isAvailable: true, sortOrder: 1 },
    ],
  },
  {
    id: 'other-food-extra-egg',
    name: 'Extra Egg',
    category: 'OTHER_FOOD',
    description: 'Tambahan telur untuk pelengkap menu makanan',
    isAvailable: true,
    sortOrder: 46,
    variants: [
      { id: 'other-food-extra-egg-p', label: 'Porsi', price: 3000, isAvailable: true, sortOrder: 1 },
    ],
  },
];
