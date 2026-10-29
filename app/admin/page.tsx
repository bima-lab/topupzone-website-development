import type { Metadata } from 'next'
import { DemoNotice } from '@/components/demo-badge'
import { StatCards } from '@/components/admin/stat-cards'
import { SalesByGame } from '@/components/admin/sales-by-game'
import { RecentTransactions } from '@/components/admin/recent-transactions'
import { demoTransactions, resolveTransaction } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Dashboard Admin',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  const transactions = demoTransactions.map(resolveTransaction)

  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 md:pt-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold md:text-3xl">Dashboard Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">Ringkasan penjualan TOPUPZONE hari ini.</p>
        </div>
        <div className="md:max-w-sm">
          <DemoNotice>Tampilan admin contoh. Belum ada autentikasi dan data bersifat statis.</DemoNotice>
        </div>
      </div>

      <StatCards transactions={transactions} />

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.6fr]">
        <SalesByGame transactions={transactions} />
        <RecentTransactions transactions={transactions} />
      </div>
    </main>
  )
}
