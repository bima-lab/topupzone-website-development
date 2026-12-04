
'use client'

import { useState } from 'react'
import { SearchX } from 'lucide-react'
import { formatDate, formatRupiah } from '@/lib/data'
import { StatusBadge } from '@/components/status-badge'
import { DemoNotice } from '@/components/demo-badge'
import { cn } from '@/lib/utils'

type Order = {
  order_code: string
  product_name: string
  player_id: string
  zone_id: string | null
  total_price: number
  status: string
  created_at: string
  games: { name: string } | null
}

type Result =
  | { kind: 'idle' }
  | { kind: 'found'; tx: Order }
  | { kind: 'missing'; invoice: string }

export function TransactionLookup({ initialInvoice }: { initialInvoice: string }) {
  const [value, setValue] = useState(initialInvoice)
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result>({ kind: 'idle' })

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const invoice = value.trim().toUpperCase()

    if (!invoice) {
      setError('Nomor invoice wajib diisi.')
      setResult({ kind: 'idle' })
      return
    }

    if (!/^TPZ-[A-Z0-9]{8}$/.test(invoice)) {
      setError('Format invoice tidak valid.')
      setResult({ kind: 'idle' })
      return
    }

    setError(undefined)
    setLoading(true)
    setResult({ kind: 'idle' })

    try {
      const response = await fetch(
        `/api/orders/lookup?invoice=${encodeURIComponent(invoice)}`
      )

      const data = await response.json()

      if (response.status === 404) {
        setResult({ kind: 'missing', invoice })
        return
      }

      if (!response.ok) {
        setError(data.error || 'Gagal mencari transaksi.')
        return
      }

      setResult({ kind: 'found', tx: data.order })
    } catch {
      setError('Tidak dapat terhubung ke server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <label htmlFor="invoice" className="mb-1.5 block text-sm font-medium">
          Nomor Invoice
        </label>

        <div className="flex gap-2">
          <input
            id="invoice"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="TPZ-XXXXXXXX"
            autoComplete="off"
            maxLength={32}
            aria-invalid={Boolean(error)}
            className={cn(
              'h-12 min-w-0 flex-1 rounded-xl border bg-card px-4 font-mono text-base uppercase focus:outline-none focus:ring-2 focus:ring-primary/40',
              error ? 'border-destructive' : 'border-input'
            )}
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-brand-gradient h-12 shrink-0 rounded-xl px-5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {loading ? 'Mencari...' : 'Cek'}
          </button>
        </div>

        {error && (
          <p className="mt-2 text-sm text-destructive">{error}</p>
        )}
      </form>

      <div aria-live="polite" className="mt-6">
        {result.kind === 'found' && (
          <section className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border p-4">
              <div>
                <p className="text-xs text-muted-foreground">Invoice</p>
                <p className="font-mono text-sm font-semibold">
                  {result.tx.order_code}
                </p>
              </div>
              <StatusBadge
  status={
    result.tx.status === 'success'
      ? 'Berhasil'
      : result.tx.status === 'failed'
        ? 'Gagal'
        : result.tx.status === 'pending'
          ? 'Menunggu Pembayaran'
          : 'Diproses'
  }
/>
            </div>

            <dl className="divide-y divide-border px-4 text-sm">
              {[
                ['Game', result.tx.games?.name ?? '-'],
                ['ID Pemain', result.tx.player_id],
                ['Zona', result.tx.zone_id ?? '-'],
                ['Item', result.tx.product_name],
                ['Waktu', formatDate(result.tx.created_at)],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-medium">{val}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center justify-between bg-secondary/50 p-4">
              <span className="text-sm font-medium">Total</span>
              <span className="font-heading text-lg font-bold text-primary">
                {formatRupiah(Number(result.tx.total_price))}
              </span>
            </div>
          </section>
        )}

        {result.kind === 'missing' && (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center">
            <SearchX className="mx-auto size-8 text-muted-foreground" />
            <p className="mt-3 font-medium">Transaksi tidak ditemukan</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Invoice {result.invoice} tidak ditemukan.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6">
        <DemoNotice>
          Status transaksi saat ini masih berupa simulasi.
        </DemoNotice>
      </div>
    </>
  )
}
