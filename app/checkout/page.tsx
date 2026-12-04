import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { AlertTriangle, ChevronLeft } from 'lucide-react'
import { formatRupiah, validateOrder } from '@/lib/data'
import { DemoNotice } from '@/components/demo-badge'
import { ConfirmOrder } from '@/components/checkout/confirm-order'

export const metadata: Metadata = { title: 'Checkout' }

type SearchParams = Promise<Record<string, string | string[] | undefined>>

function pick(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

export default async function CheckoutPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const order = await validateOrder({
    game: pick(params.game),
    item: pick(params.item),
    uid: pick(params.uid),
    zone: pick(params.zone),
    pay: pick(params.pay),
  })

  if (!order.ok) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-xl font-bold">Data pesanan tidak valid</h1>
        <p className="mt-2 text-sm text-muted-foreground">{order.error}</p>
        <Link
          href={pick(params.game) ? `/game/${pick(params.game)}` : '/'}
          className="bg-brand-gradient mt-6 inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold text-white"
        >
          Ulangi Pesanan
        </Link>
      </main>
    )
  }

  const { game, product, payment, uid, zone, total } = order
  const rows = [
    { label: 'Game', value: game.name },
    { label: game.idLabel, value: uid },
    ...(game.zone && zone ? [{ label: game.zone.label, value: zone }] : []),
    { label: 'Item', value: product.label },
    { label: 'Pembayaran', value: payment.name },
  ]

  return (
    <main className="mx-auto max-w-xl px-4 pt-4 md:pt-8">
      <Link
        href={`/game/${game.slug}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Ubah pesanan
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Ringkasan Pesanan</h1>

      <section className="mt-5 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center gap-3 border-b border-border p-4">
          <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
            <Image src={game.image} alt="" fill sizes="56px" className="object-cover" />
          </div>
          <div>
            <p className="font-semibold">{product.label}</p>
            <p className="text-sm text-muted-foreground">{game.name}</p>
          </div>
        </div>
        <dl className="divide-y divide-border px-4">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4 py-3 text-sm">
              <dt className="text-muted-foreground">{row.label}</dt>
              <dd className="break-all text-right font-medium">{row.value}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-muted-foreground">Harga</dt>
            <dd className="font-medium">{formatRupiah(product.price)}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-muted-foreground">Biaya layanan</dt>
            <dd className="font-medium">{payment.fee === 0 ? 'Gratis' : formatRupiah(payment.fee)}</dd>
          </div>
        </dl>
        <div className="flex items-center justify-between bg-secondary/50 p-4">
          <span className="text-sm font-medium">Total Bayar</span>
          <span className="font-heading text-xl font-bold text-primary">{formatRupiah(total)}</span>
        </div>
      </section>

      <div className="mt-4">
        <DemoNotice>
          Ini simulasi. Tidak ada pembayaran yang diproses dan tidak ada item yang dikirim ke akun
          game.
        </DemoNotice>
      </div>

      <ConfirmOrder
  gameId={game.id!}
  productId={product.id}
  gameSlug={game.slug}
  paymentId={payment.id}
  gameName={game.name}
  productLabel={product.label}
  playerId={uid}
  zoneId={zone}
  total={total}
/>
    </main>
  )
}
