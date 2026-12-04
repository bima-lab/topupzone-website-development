'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Copy } from 'lucide-react'
import { formatRupiah } from '@/lib/data'

function createDemoInvoice() {
  const random = crypto.getRandomValues(new Uint32Array(1))[0] % 900000
  return `TPZ-DEMO-${String(100000 + random)}`
}

export function ConfirmOrder({
  gameId,
  productId,
  gameSlug,
  paymentId,
  gameName,
  productLabel,
  playerId,
  zoneId,
  total,
}: {
  gameId: string
productId: string
gameSlug: string
paymentId: string
gameName: string
  productLabel: string
  playerId: string
  zoneId?: string
  total: number
}) {
  const [invoice, setInvoice] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  async function copyInvoice() {
    if (!invoice) return
    try {
      await navigator.clipboard.writeText(invoice)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  if (!invoice) {
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
  gameSlug,
  item: productId,
  uid: playerId,
  zone: zoneId,
  pay: paymentId,
}),
          })

          const result = await response.json()

          if (!response.ok) {
            alert(result.error || 'Gagal membuat pesanan')
            return
          }

          setInvoice(result.invoice)
        } catch {
          alert('Tidak dapat terhubung ke server')
        }
      }}
      className="bg-brand-gradient mt-5 h-12 w-full rounded-xl text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-opacity hover:opacity-90"
    >
      Konfirmasi Pesanan
    </button>
  )
}



  return (
    <section
      aria-live="polite"
      className="mt-5 rounded-2xl border border-success/40 bg-success/5 p-5 text-center"
    >
      <CheckCircle2 className="mx-auto size-10 text-success" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-bold">Pesanan Berhasil Dibuat</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {productLabel} untuk {gameName} — {formatRupiah(total)}
      </p>
      <div className="mx-auto mt-4 flex max-w-xs items-center justify-between gap-2 rounded-xl border border-border bg-background px-4 py-3">
        <span className="font-mono text-sm font-semibold">{invoice}</span>
        <button
          type="button"
          onClick={copyInvoice}
          aria-label="Salin nomor invoice"
          className="flex items-center gap-1 text-xs text-primary hover:underline"
        >
          <Copy className="size-3.5" aria-hidden="true" />
          {copied ? 'Tersalin' : 'Salin'}
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Nomor invoice ini hanya simulasi dan tidak tersimpan. Gunakan contoh{' '}
        <span className="font-mono text-foreground">TPZ-DEMO-1001</span> untuk mencoba fitur cek
        transaksi.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Link
          href="/"
          className="flex h-11 items-center justify-center rounded-xl border border-border text-sm font-semibold hover:bg-secondary"
        >
          Beranda
        </Link>
        <Link
          href={`/cek-transaksi?invoice=${encodeURIComponent(invoice)}`}
          className="bg-brand-gradient flex h-11 items-center justify-center rounded-xl text-sm font-semibold text-white"
        >
          Cek Transaksi
        </Link>
      </div>
    </section>
  )
}
