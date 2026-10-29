import type { Metadata } from 'next'
import { TransactionLookup } from '@/components/transaction/transaction-lookup'

export const metadata: Metadata = { title: 'Cek Transaksi' }

export default async function CekTransaksiPage({
  searchParams,
}: {
  searchParams: Promise<{ invoice?: string | string[] }>
}) {
  const { invoice } = await searchParams
  const initial = (Array.isArray(invoice) ? invoice[0] : invoice) ?? ''

  return (
    <main className="mx-auto max-w-xl px-4 pt-6 md:pt-12">
      <h1 className="text-2xl font-bold md:text-3xl">Cek Transaksi</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Masukkan nomor invoice untuk melihat status pesanan kamu.
      </p>
      <TransactionLookup key={initial} initialInvoice={initial.slice(0, 32)} />
    </main>
  )
}
