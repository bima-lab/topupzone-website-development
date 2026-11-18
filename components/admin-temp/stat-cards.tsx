import { CheckCircle2, Clock, Gamepad2, Wallet } from 'lucide-react'
import { formatRupiah, games, type resolveTransaction } from '@/lib/data'

type Tx = ReturnType<typeof resolveTransaction>

export function StatCards({ transactions }: { transactions: Tx[] }) {
  const success = transactions.filter((tx) => tx.status === 'Berhasil')
  const revenue = success.reduce((sum, tx) => sum + tx.total, 0)
  const pending = transactions.filter(
    (tx) => tx.status === 'Diproses' || tx.status === 'Menunggu Pembayaran',
  ).length

  const stats = [
    { label: 'Pendapatan', value: formatRupiah(revenue), icon: Wallet, tone: 'text-primary bg-primary/10' },
    { label: 'Transaksi Berhasil', value: `${success.length}`, icon: CheckCircle2, tone: 'text-success bg-success/10' },
    { label: 'Menunggu / Proses', value: `${pending}`, icon: Clock, tone: 'text-warning bg-warning/10' },
    { label: 'Game Aktif', value: `${games.length}`, icon: Gamepad2, tone: 'text-accent bg-accent/10' },
  ]

  return (
    <ul className="mt-6 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
      {stats.map((stat) => (
        <li key={stat.label} className="rounded-2xl border border-border bg-card p-4">
          <span className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}>
            <stat.icon className="size-4.5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-xs text-muted-foreground">{stat.label}</p>
          <p className="mt-0.5 truncate font-heading text-lg font-bold md:text-xl">{stat.value}</p>
        </li>
      ))}
    </ul>
  )
}
