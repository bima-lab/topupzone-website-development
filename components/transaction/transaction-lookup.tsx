'use client'

import { useState } from 'react'
import { SearchX } from 'lucide-react'
import { demoTransactions, formatDate, formatRupiah, resolveTransaction } from '@/lib/data'
import { StatusBadge } from '@/components/status-badge'
import { DemoNotice } from '@/components/demo-badge'
import { cn } from '@/lib/utils'

const INVOICE_PATTERN = /^TPZ-DEMO-\d{4,6}$/

function findTransaction(invoice: string) {
  const tx = demoTransactions.find((item) => item.invoice === invoice)
  return tx ? resolveTransaction(tx) : null
}

type Result =
  | { kind: 'idle' }
  | { kind: 'found'; tx: ReturnType<typeof resolveTransaction> }
  | { kind: 'missing'; invoice: string }

function lookup(raw: string): { error?: string; result: Result } {
  const invoice = raw.trim().toUpperCase()
  if (!invoice) return { error: 'Nomor invoice wajib diisi.', result: { kind: 'idle' } }
  if (!INVOICE_PATTERN.test(invoice))
    return { error: 'Format invoice: TPZ-DEMO-1234.', result: { kind: 'idle' } }
  const tx = findTransaction(invoice)
  return { result: tx ? { kind: 'found', tx } : { kind: 'missing', invoice } }
}

export function TransactionLookup({ initialInvoice }: { initialInvoice: string }) {
  const initial = initialInvoice ? lookup(initialInvoice) : { result: { kind: 'idle' } as Result }
  const [value, setValue] = useState(initialInvoice)
  const [error, setError] = useState<string | undefined>(initial.error)
  const [result, setResult] = useState<Result>(initial.result)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = lookup(value)
    setError(next.error)
    setResult(next.result)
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
            onChange={(e) => {
              setValue(e.target.value)
              setError(undefined)
            }}
            placeholder="TPZ-DEMO-1001"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={32}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'invoice-error' : 'invoice-hint'}
            className={cn(
              'h-12 min-w-0 flex-1 rounded-xl border bg-card px-4 font-mono text-base uppercase placeholder:normal-case placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40',
              error ? 'border-destructive' : 'border-input focus:border-primary',
            )}
          />
          <button
            type="submit"
            className="bg-brand-gradient h-12 shrink-0 rounded-xl px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Cek
          </button>
        </div>
        {error ? (
          <p id="invoice-error" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        ) : (
          <p id="invoice-hint" className="mt-2 text-xs text-muted-foreground">
            Contoh invoice demo: TPZ-DEMO-1001 sampai TPZ-DEMO-1006.
          </p>
        )}
      </form>

      <div aria-live="polite" className="mt-6">
        {result.kind === 'found' && (
          <section className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between gap-3 border-b border-border p-4">
              <div>
                <p className="text-xs text-muted-foreground">Invoice</p>
                <p className="font-mono text-sm font-semibold">{result.tx.invoice}</p>
              </div>
              <StatusBadge status={result.tx.status} />
            </div>
            <dl className="divide-y divide-border px-4 text-sm">
              {[
                ['Game', result.tx.game?.name],
                [result.tx.game?.idLabel ?? 'ID', result.tx.userId + (result.tx.zone ? ` (${result.tx.zone})` : '')],
                ['Item', result.tx.product?.label],
                ['Pembayaran', result.tx.payment?.name],
                ['Waktu', formatDate(result.tx.createdAt)],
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
                {formatRupiah(result.tx.total)}
              </span>
            </div>
          </section>
        )}
        {result.kind === 'missing' && (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center">
            <SearchX className="mx-auto size-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-medium">Transaksi tidak ditemukan</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Invoice <span className="font-mono">{result.invoice}</span> tidak ada di data demo.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6">
        <DemoNotice>Data transaksi di halaman ini adalah contoh statis untuk keperluan demo.</DemoNotice>
      </div>
    </>
  )
}
