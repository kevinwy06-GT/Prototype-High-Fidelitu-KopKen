export const OUTLETS = [
  {
    id: 'siwalankerto',
    name: 'Kopi Kenangan Siwalankerto',
    area: 'Jl. Siwalankerto No. 112 (Dekat UK Petra)',
    distance: '350 m',
    distanceMeters: 350,
    isNearest: true,
    crowd: 'Ramai',
    activeQueueCount: 6,
    estMinutes: 11,
    openHours: '07.00 – 22.00',
    outOfStockIds: ['matcha-latte', 'almond-croissant'],
    space: { type: 'parking', layout: 'XXOXXXXOXXOX', camera: 'Kamera Parkir Depan Ruko' },
  },
  {
    id: 'petra-square',
    name: 'Kopi Kenangan Petra Square',
    area: 'Ruko Petra Square Blok B-4',
    distance: '650 m',
    distanceMeters: 650,
    isNearest: false,
    crowd: 'Sedang',
    activeQueueCount: 2,
    estMinutes: 4,
    openHours: '07.00 – 21.00',
    outOfStockIds: ['caramel-macchiato'],
    space: { type: 'table', layout: 'XOXOOXOX', camera: 'Kamera Area Tempat Duduk' },
  },
  {
    id: 'jemursari',
    name: 'Kopi Kenangan Jemursari',
    area: 'Jl. Raya Jemursari No. 78',
    distance: '1,8 km',
    distanceMeters: 1800,
    isNearest: false,
    crowd: 'Sepi',
    activeQueueCount: 0,
    estMinutes: 2,
    openHours: '07.00 – 22.00',
    outOfStockIds: [],
    space: { type: 'parking', layout: 'XOOXOOOXOOOXOOXO', camera: 'Kamera Area Parkir' },
  },
  {
    id: 'tunjungan',
    name: 'Kopi Kenangan Tunjungan Plaza 3',
    area: 'TP 3 Lantai LG, Surabaya Pusat',
    distance: '6,2 km',
    distanceMeters: 6200,
    isNearest: false,
    crowd: 'Ramai',
    activeQueueCount: 9,
    estMinutes: 15,
    openHours: '10.00 – 22.00',
    outOfStockIds: ['thai-tea'],
    space: { type: 'table', layout: 'XXXXXXXXXX', camera: 'Kamera Area Tempat Duduk' },
  },
]

/**
 * Ketersediaan tempat per gerai (data dummy statis, identik di Prototype 1 & 2).
 * layout: 1 karakter = 1 slot parkir / 1 meja. X = terisi, O = kosong.
 * Gerai standalone -> type 'parking'; gerai di mall -> type 'table'; tanpa fasilitas -> space tidak ada.
 */
export function getSpace(outlet) {
  if (!outlet || !outlet.space) return null
  const { type, layout, camera } = outlet.space
  const slots = layout.split('').map((c) => c === 'X')
  const total = slots.length
  const free = slots.filter((occupied) => !occupied).length
  const status = free === 0 ? 'Penuh' : free / total <= 0.25 ? 'Terbatas' : 'Tersedia'
  return {
    type,
    camera,
    slots,
    total,
    free,
    status,
    label: type === 'parking' ? 'Parkir' : 'Meja',
    noun: type === 'parking' ? 'slot parkir' : 'meja',
  }
}

export const MENU_ITEMS = [
  {
    id: 'kopi-kenangan-mantan',
    name: 'Kopi Kenangan Mantan',
    category: 'Kopi',
    price: 19000,
    tag: 'Terlaris',
    description: 'Signature es kopi susu dengan espresso 100% Arabica, susu segar, dan gula aren alami.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '180 kkal',
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Kopi',
    price: 15000,
    tag: 'Ekonomis',
    description: 'Espresso murni biji kopi pilihan dengan air mineral dingin atau panas. Segar tanpa gula.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '15 kkal',
  },
  {
    id: 'kopi-susu-black-aren',
    name: 'Kopi Susu Black Aren',
    category: 'Kopi',
    price: 22000,
    tag: 'Strong',
    description: 'Double shot espresso pekat dipadukan susu creamy dan aroma gula aren panggang.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '210 kkal',
  },
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    category: 'Kopi',
    price: 24000,
    tag: 'Favorit',
    description: 'Perpaduan lembut susu segar, vanilla, espresso, dan drizzle saus karamel manis.',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '250 kkal',
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Non-Kopi',
    price: 25000,
    tag: 'Non-Kopi',
    description: 'Bubuk Uji Matcha Jepang autentik yang lembut dipadukan dengan susu segar.',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '220 kkal',
  },
  {
    id: 'thai-tea',
    name: 'Thai Tea Kenangan',
    category: 'Non-Kopi',
    price: 18000,
    tag: 'Segar',
    description: 'Teh Thailand autentik beraroma rempah lembut dengan racikan susu creamy.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&q=80',
    customizable: true,
    calories: '230 kkal',
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'Pastry',
    price: 16000,
    tag: 'Teman Kopi',
    description: 'Pastry klasik berlapis mentega Prancis, renyah di luar dan lembut hangat di dalam.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80',
    customizable: false,
    calories: '270 kkal',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    category: 'Pastry',
    price: 18000,
    tag: 'Hangat',
    description: 'Pastry renyah dengan isian batang cokelat hitam Belgia yang meleleh.',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=400&q=80',
    customizable: false,
    calories: '310 kkal',
  },
  {
    id: 'almond-croissant',
    name: 'Almond Croissant',
    category: 'Pastry',
    price: 22000,
    tag: 'Spesial',
    description: 'Croissant lembut isi krim almond dengan taburan irisan kacang almond panggang.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80',
    customizable: false,
    calories: '340 kkal',
  },
]

export const CUSTOM_OPTIONS = {
  sizes: [
    { id: 'regular', label: 'Regular', volume: '360 ml', priceDelta: 0 },
    { id: 'large', label: 'Large', volume: '480 ml', priceDelta: 5000 },
  ],
  ice: [
    { id: 'normal-ice', label: 'Es Normal' },
    { id: 'less-ice', label: 'Sedikit Es' },
    { id: 'no-ice', label: 'Tanpa Es' },
    { id: 'hot', label: 'Panas' },
  ],
  sugar: [
    { id: 'normal-sugar', label: 'Normal (100%)' },
    { id: 'less-sugar', label: 'Sedikit (50%)' },
    { id: 'no-sugar', label: 'Tanpa Gula (0%)' },
  ],
  toppings: [
    { id: 'extra-shot', label: 'Ekstra Espresso', priceDelta: 5000 },
    { id: 'oat-milk', label: 'Ganti Susu Oat', priceDelta: 7000 },
    { id: 'grass-jelly', label: 'Cincau (Grass Jelly)', priceDelta: 4000 },
    { id: 'caramel-sauce', label: 'Saus Karamel', priceDelta: 4000 },
  ],
}

export const VOUCHERS = [
  {
    id: 'v-hemat30',
    code: 'HEMAT30',
    title: 'Diskon 30% Pick-up Harian',
    subtitle: 'Potongan hingga Rp12.000 khusus ambil sendiri',
    category: 'Pick-up',
    serviceType: 'pickup',
    discountType: 'percent',
    value: 30,
    maxDiscount: 12000,
    minSpend: 18000,
    expiry: 'Berlaku hari ini • 23:59',
    badge: 'Paling Hemat',
  },
  {
    id: 'v-kopi10k',
    code: 'KOPI10K',
    title: 'Potongan Rp10.000 Kopi Harian',
    subtitle: 'Min. belanja Rp25.000 untuk semua minuman',
    category: 'Harian',
    serviceType: 'all',
    discountType: 'flat',
    value: 10000,
    maxDiscount: 10000,
    minSpend: 25000,
    expiry: 'Berlaku s/d 30 Nov',
    badge: 'Populer',
  },
  {
    id: 'v-pastry25',
    code: 'PASTRY25',
    title: 'Hemat 25% Kopi + Pastry',
    subtitle: 'Min. belanja Rp30.000, maks. diskon Rp15.000',
    category: 'Bundling',
    serviceType: 'all',
    discountType: 'percent',
    value: 25,
    maxDiscount: 15000,
    minSpend: 30000,
    expiry: 'Berlaku s/d 30 Nov',
    badge: 'Bundling',
  },
  {
    id: 'v-ongkir',
    code: 'ONGKIRFREE',
    title: 'Gratis Ongkir Delivery',
    subtitle: 'Potongan ongkir Rp8.000 untuk pesanan antar',
    category: 'Delivery',
    serviceType: 'delivery',
    discountType: 'flat',
    value: 8000,
    maxDiscount: 8000,
    minSpend: 20000,
    expiry: 'Berlaku hari ini',
    badge: 'Delivery',
  },
  {
    id: 'v-member5k',
    code: 'MEMBER5K',
    title: 'Voucher Member Setia Rp5.000',
    subtitle: 'Min. belanja Rp15.000, berlaku Pick-up & Delivery',
    category: 'Member',
    serviceType: 'all',
    discountType: 'flat',
    value: 5000,
    maxDiscount: 5000,
    minSpend: 15000,
    expiry: 'Berlaku s/d 15 Des',
    badge: 'Member',
  },
]

export const DEFAULT_REGULAR_ORDERS = [
  {
    id: 'reg-1',
    label: 'Pesanan Reguler Saya',
    menuId: 'kopi-kenangan-mantan',
    name: 'Kopi Kenangan Mantan',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&q=80',
    size: 'Large (480 ml)',
    ice: 'Sedikit Es',
    sugar: 'Sedikit (50%)',
    toppings: ['Ekstra Espresso', 'Ganti Susu Oat'],
    unitPrice: 36000,
    notes: 'Susu jangan terlalu penuh',
  },
]

export const INITIAL_HISTORY = [
  {
    id: 'KK-8821',
    date: 'Kemarin, 09:40',
    outletName: 'Kopi Kenangan Siwalankerto',
    serviceType: 'pickup',
    status: 'Selesai',
    items: [
      {
        menuId: 'kopi-kenangan-mantan',
        name: 'Kopi Kenangan Mantan',
        qty: 1,
        summary: 'Regular (360 ml) • Sedikit Es • Sedikit (50%)',
        unitPrice: 19000,
      },
    ],
    total: 13300,
    discount: 5700,
    pointsEarned: 15,
  },
  {
    id: 'KK-8745',
    date: '18 Nov, 14:15',
    outletName: 'Kopi Kenangan Petra Square',
    serviceType: 'pickup',
    status: 'Selesai',
    items: [
      {
        menuId: 'kopi-kenangan-mantan',
        name: 'Kopi Kenangan Mantan',
        qty: 1,
        summary: 'Large (480 ml) • Sedikit Es • Sedikit (50%) • Ekstra Espresso, Ganti Susu Oat',
        unitPrice: 36000,
      },
    ],
    total: 36000,
    discount: 0,
    pointsEarned: 36,
  },
]

export const SCHEDULE_SLOTS = [
  { id: 'now', label: 'Ambil Sekarang', sublabel: 'Langsung diproses barista' },
  { id: '15m', label: '+15 Menit lagi', sublabel: 'Siap sekitar 15 menit dari sekarang' },
  { id: '30m', label: '+30 Menit lagi', sublabel: 'Cocok saat masih di perjalanan' },
  { id: '60m', label: '+1 Jam lagi', sublabel: 'Jadwalkan di sela jam kuliah/kerja' },
]

export function formatRp(amount) {
  return 'Rp' + Number(amount || 0).toLocaleString('id-ID')
}

export function calculateVoucherDiscount(voucher, subtotal, serviceType) {
  if (!voucher) return 0
  if (voucher.serviceType !== 'all' && voucher.serviceType !== serviceType) return 0
  if (subtotal < voucher.minSpend) return 0
  if (voucher.discountType === 'percent') {
    return Math.min(Math.round((subtotal * voucher.value) / 100), voucher.maxDiscount)
  }
  return Math.min(voucher.value, subtotal)
}

export function getVoucherStatus(voucher, subtotal, serviceType, cartCount = 0) {
  if (!voucher) return { eligible: false, saving: 0, reason: null, isPreSelected: false }
  if (cartCount === 0) {
    return { eligible: true, saving: 0, reason: null, isPreSelected: true }
  }
  if (voucher.serviceType !== 'all' && voucher.serviceType !== serviceType) {
    return {
      eligible: false,
      saving: 0,
      reason: `Khusus layanan ${voucher.serviceType === 'pickup' ? 'Pick-up' : 'Delivery'}`,
      isPreSelected: false,
    }
  }
  if (subtotal < voucher.minSpend) {
    const needMore = Math.max(0, voucher.minSpend - subtotal)
    return {
      eligible: false,
      saving: 0,
      reason: `Tambah ${formatRp(needMore)} lagi`,
      isPreSelected: false,
    }
  }
  const saving = calculateVoucherDiscount(voucher, subtotal, serviceType)
  return { eligible: saving > 0, saving, reason: null, isPreSelected: false }
}
