import { supabase } from './supabase'
export type Product = {
  id: string
  label: string
  price: number
  bonus?: string
  popular?: boolean
}

export type Game = {
  id?: string
  slug: string
  name: string
  publisher: string
  category: string
  image: string
  currency: string
  idLabel: string
  idPlaceholder: string
  idHint: string
  idPattern: RegExp
  idError: string
  zone?: {
    label: string
    placeholder?: string
    options?: string[]
    pattern?: RegExp
    error: string
  }
  products: Product[]
}
  export type GameCatalogItem = Pick<
  Game,
  'slug' | 'name' | 'publisher' | 'category' | 'image' | 'products'
>


export type PaymentMethod = {
  id: string
  name: string
  group: 'E-Wallet' | 'QRIS' | 'Virtual Account'
  fee: number
}

export type TransactionStatus = 'Berhasil' | 'Diproses' | 'Menunggu Pembayaran' | 'Gagal'

export type Transaction = {
  invoice: string
  gameSlug: string
  productId: string
  userId: string
  zone?: string
  paymentId: string
  status: TransactionStatus
  createdAt: string
}

export const games: Game[] = [
  {
    slug: 'mobile-legends',
    name: 'Mobile Legends',
    publisher: 'Moonton',
    category: 'MOBA',
    image: '/games/mobile-legends.png',
    currency: 'Diamonds',
    idLabel: 'User ID',
    idPlaceholder: 'Contoh: 12345678',
    idHint: 'Buka profil di game, User ID dan Zone ID ada di bawah nama akun.',
    idPattern: /^\d{6,12}$/,
    idError: 'User ID harus 6–12 digit angka.',
    zone: {
      label: 'Zone ID',
      placeholder: 'Contoh: 2001',
      pattern: /^\d{4,5}$/,
      error: 'Zone ID harus 4–5 digit angka.',
    },
    products: [
      { id: 'ml-86', label: '86 Diamonds', price: 22000 },
      { id: 'ml-172', label: '172 Diamonds', price: 44000 },
      { id: 'ml-257', label: '257 Diamonds', price: 65000, popular: true },
      { id: 'ml-344', label: '344 Diamonds', price: 87000 },
      { id: 'ml-514', label: '514 Diamonds', price: 130000, bonus: '+ Bonus 14' },
      { id: 'ml-706', label: '706 Diamonds', price: 177000 },
      { id: 'ml-wdp', label: 'Weekly Diamond Pass', price: 28000, popular: true },
      { id: 'ml-twilight', label: 'Twilight Pass', price: 145000 },
    ],
  },
  {
    slug: 'free-fire',
    name: 'Free Fire',
    publisher: 'Garena',
    category: 'Battle Royale',
    image: '/games/free-fire.png',
    currency: 'Diamonds',
    idLabel: 'Player ID',
    idPlaceholder: 'Contoh: 1234567890',
    idHint: 'Player ID ada di halaman profil, tepat di bawah nickname.',
    idPattern: /^\d{8,12}$/,
    idError: 'Player ID harus 8–12 digit angka.',
    products: [
      { id: 'ff-70', label: '70 Diamonds', price: 10000 },
      { id: 'ff-140', label: '140 Diamonds', price: 20000 },
      { id: 'ff-355', label: '355 Diamonds', price: 50000, popular: true },
      { id: 'ff-720', label: '720 Diamonds', price: 100000 },
      { id: 'ff-1450', label: '1.450 Diamonds', price: 200000, bonus: '+ Bonus 50' },
      { id: 'ff-member-week', label: 'Member Mingguan', price: 30000, popular: true },
      { id: 'ff-member-month', label: 'Member Bulanan', price: 90000 },
    ],
  },
  {
    slug: 'pubg-mobile',
    name: 'PUBG Mobile',
    publisher: 'Tencent Games',
    category: 'Battle Royale',
    image: '/games/pubg-mobile.png',
    currency: 'UC',
    idLabel: 'Character ID',
    idPlaceholder: 'Contoh: 5123456789',
    idHint: 'Ketuk avatar di pojok kiri atas, Character ID tampil di profil.',
    idPattern: /^\d{5,12}$/,
    idError: 'Character ID harus 5–12 digit angka.',
    products: [
      { id: 'pubg-60', label: '60 UC', price: 15000 },
      { id: 'pubg-325', label: '325 UC', price: 75000, popular: true },
      { id: 'pubg-660', label: '660 UC', price: 150000 },
      { id: 'pubg-1800', label: '1.800 UC', price: 375000, bonus: '+ Bonus 100' },
      { id: 'pubg-3850', label: '3.850 UC', price: 750000 },
      { id: 'pubg-rp', label: 'Royale Pass', price: 145000 },
    ],
  },
  {
    slug: 'valorant',
    name: 'Valorant',
    publisher: 'Riot Games',
    category: 'FPS Taktis',
    image: '/games/valorant.png',
    currency: 'VP',
    idLabel: 'Riot ID',
    idPlaceholder: 'Contoh: NamaKamu#ID1',
    idHint: 'Format Riot ID adalah Nama#TAG, cek di pojok kanan atas client.',
    idPattern: /^[\p{L}\p{N} ]{3,16}#[A-Za-z0-9]{3,5}$/u,
    idError: 'Gunakan format Nama#TAG, contoh: NamaKamu#ID1.',
    products: [
      { id: 'val-475', label: '475 VP', price: 55000 },
      { id: 'val-1000', label: '1.000 VP', price: 110000, popular: true },
      { id: 'val-2050', label: '2.050 VP', price: 220000 },
      { id: 'val-3650', label: '3.650 VP', price: 385000, bonus: '+ Bonus 150' },
      { id: 'val-5350', label: '5.350 VP', price: 550000 },
    ],
  },
  {
    slug: 'roblox',
    name: 'Roblox',
    publisher: 'Roblox Corporation',
    category: 'Sandbox',
    image: '/games/roblox.png',
    currency: 'Robux',
    idLabel: 'Username Roblox',
    idPlaceholder: 'Contoh: PlayerHebat_01',
    idHint: 'Gunakan username (bukan display name). Cek di menu Settings.',
    idPattern: /^[A-Za-z0-9_]{3,20}$/,
    idError: 'Username 3–20 karakter: huruf, angka, atau underscore.',
    products: [
      { id: 'rbx-80', label: '80 Robux', price: 16000 },
      { id: 'rbx-400', label: '400 Robux', price: 75000, popular: true },
      { id: 'rbx-800', label: '800 Robux', price: 149000 },
      { id: 'rbx-1700', label: '1.700 Robux', price: 299000 },
      { id: 'rbx-premium', label: 'Premium 450 / bulan', price: 79000 },
    ],
  },
  {
    slug: 'genshin-impact',
    name: 'Genshin Impact',
    publisher: 'HoYoverse',
    category: 'RPG Open World',
    image: '/games/genshin-impact.png',
    currency: 'Genesis Crystals',
    idLabel: 'UID',
    idPlaceholder: 'Contoh: 812345678',
    idHint: 'UID 9 digit tampil di pojok kanan bawah layar game.',
    idPattern: /^\d{9}$/,
    idError: 'UID harus tepat 9 digit angka.',
    zone: {
      label: 'Server',
      options: ['Asia', 'America', 'Europe', 'TW, HK, MO'],
      error: 'Pilih server akun kamu.',
    },
    products: [
      { id: 'gi-60', label: '60 Genesis Crystals', price: 16000 },
      { id: 'gi-330', label: '300 + 30 Crystals', price: 79000 },
      { id: 'gi-1090', label: '980 + 110 Crystals', price: 249000 },
      { id: 'gi-2240', label: '1.980 + 260 Crystals', price: 479000 },
      { id: 'gi-welkin', label: 'Blessing of the Welkin Moon', price: 79000, popular: true },
    ],
  },
]

export const paymentMethods: PaymentMethod[] = [
  { id: 'qris', name: 'QRIS', group: 'QRIS', fee: 0 },
  { id: 'dana', name: 'DANA', group: 'E-Wallet', fee: 1000 },
  { id: 'gopay', name: 'GoPay', group: 'E-Wallet', fee: 1000 },
  { id: 'ovo', name: 'OVO', group: 'E-Wallet', fee: 1000 },
  { id: 'shopeepay', name: 'ShopeePay', group: 'E-Wallet', fee: 1000 },
  { id: 'va-bca', name: 'BCA Virtual Account', group: 'Virtual Account', fee: 4000 },
]

export const demoTransactions: Transaction[] = [
  {
    invoice: 'TPZ-DEMO-1001',
    gameSlug: 'mobile-legends',
    productId: 'ml-257',
    userId: '12345678',
    zone: '2001',
    paymentId: 'qris',
    status: 'Berhasil',
    createdAt: '2026-10-29T08:12:00+07:00',
  },
  {
    invoice: 'TPZ-DEMO-1002',
    gameSlug: 'free-fire',
    productId: 'ff-355',
    userId: '1234567890',
    paymentId: 'dana',
    status: 'Diproses',
    createdAt: '2026-10-29T09:40:00+07:00',
  },
  {
    invoice: 'TPZ-DEMO-1003',
    gameSlug: 'genshin-impact',
    productId: 'gi-welkin',
    userId: '812345678',
    zone: 'Asia',
    paymentId: 'gopay',
    status: 'Menunggu Pembayaran',
    createdAt: '2026-10-29T10:05:00+07:00',
  },
  {
    invoice: 'TPZ-DEMO-1004',
    gameSlug: 'valorant',
    productId: 'val-1000',
    userId: 'Ranger#ID1',
    paymentId: 'va-bca',
    status: 'Gagal',
    createdAt: '2026-10-28T21:30:00+07:00',
  },
  {
    invoice: 'TPZ-DEMO-1005',
    gameSlug: 'pubg-mobile',
    productId: 'pubg-325',
    userId: '5123456789',
    paymentId: 'ovo',
    status: 'Berhasil',
    createdAt: '2026-10-28T19:02:00+07:00',
  },
  {
    invoice: 'TPZ-DEMO-1006',
    gameSlug: 'roblox',
    productId: 'rbx-400',
    userId: 'PlayerHebat_01',
    paymentId: 'shopeepay',
    status: 'Berhasil',
    createdAt: '2026-10-28T16:45:00+07:00',
  },
]

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug)
}

export function getProduct(game: Game, productId: string) {
  return game.products.find((product) => product.id === productId)
}

export function getPayment(paymentId: string) {
  return paymentMethods.find((method) => method.id === paymentId)
}

export function startingPrice(game: GameCatalogItem) {
  return Math.min(...game.products.map((product) => product.price))
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(iso))
}

export function resolveTransaction(tx: Transaction) {
  const game = getGame(tx.gameSlug)
  const product = game ? getProduct(game, tx.productId) : undefined
  const payment = getPayment(tx.paymentId)
  const total = (product?.price ?? 0) + (payment?.fee ?? 0)
  return { ...tx, game, product, payment, total }
}

export async function validateOrder(input: {
  game?: string
  item?: string
  uid?: string
  zone?: string
  pay?: string
}) {
  const game = input.game
  ? (await fetchGames()).find((item) => item.slug === input.game)
  : undefined
  if (!game) return { ok: false as const, error: 'Game tidak ditemukan.' }
  const product = input.item
  ? game.products.find((item) => item.id === input.item)
  : undefined
  if (!product) return { ok: false as const, error: 'Nominal top up tidak valid.' }
  const uid = (input.uid ?? '').trim()
  if (!game.idPattern.test(uid)) return { ok: false as const, error: game.idError }
  const zone = (input.zone ?? '').trim()
  if (game.zone) {
    const validZone = game.zone.options
      ? game.zone.options.includes(zone)
      : game.zone.pattern?.test(zone)
    if (!validZone) return { ok: false as const, error: game.zone.error }
  }
  const payment = input.pay ? getPayment(input.pay) : undefined
  if (!payment) return { ok: false as const, error: 'Metode pembayaran tidak valid.' }
  return {
    ok: true as const,
    game,
    product,
    payment,
    uid,
    zone: game.zone ? zone : undefined,
    total: product.price + payment.fee,
  }
}

export async function fetchGames(): Promise<Game[]> {
  const { data: gameRows, error: gameError } = await supabase
    .from('games')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')

  if (gameError) {
    console.error('Gagal mengambil game:', gameError)
    return []
  }

  const { data: productRows, error: productError } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)

  if (productError) {
    console.error('Gagal mengambil produk:', productError)
    return []
  }

  return (gameRows ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    publisher: row.publisher,
    category: row.category,
    image: row.image_url || row.image || '',
    currency: row.currency,
    idLabel: row.id_label,
    idPlaceholder: row.id_placeholder,
    idHint: row.id_hint,
    idPattern: new RegExp(row.id_pattern, 'u'),
    idError: row.id_error,

    zone: row.zone_label
      ? {
          label: row.zone_label,
          placeholder: row.zone_placeholder,
          options: row.zone_options ?? undefined,
          pattern: row.zone_pattern
            ? new RegExp(row.zone_pattern, 'u')
            : undefined,
          error: row.zone_error,
        }
      : undefined,

    products: (productRows ?? [])
      .filter((product) => product.game_id === row.id)
      .map((product) => ({
        id: product.id,
        label: product.amount_label || product.name,
        price: Number(product.price),
        bonus: product.bonus ?? undefined,
        popular: Boolean(product.is_popular),
      })),
  }))
}
