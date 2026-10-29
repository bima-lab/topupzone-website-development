import { formatDate, formatRupiah, type resolveTransaction } from '@/lib/data'
import { StatusBadge } from '@/components/status-badge'

type Tx = ReturnType<typeof resolveTransaction>

export function RecentTransactions({ transactions }: { transactions: Tx[] }) {
  return (
    <section aria-labelledby="recent-title" className="rounded-2xl border border-border bg-card p-4 md:p-5">
      <h2 id="recent-title" className="text-base font-semibold">
        Transaksi Terbaru
      </h2>

      <ul className="mt-4 flex flex-col divide-y divide-border md:hidden">
        {transactions.map((tx) => (
          <li key={tx.invoice} className="flex items-start justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="font-mono text-xs text-muted-foreground">{tx.invoice}</p>
              <p className="truncate text-sm font-medium">
                {tx.game?.name} · {tx.product?.label}
              </p>
              <p className="text-xs text-muted-foreground">{formatRupiah(tx.total)}</p>
            </div>
            <StatusBadge status={tx.status} />
          </li>
        ))}
      </ul>

      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm [&_td]:pr-3 [&_td]:whitespace-nowrap [&_th]:pr-3">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b border-border">
              <th scope="col" className="pb-2 font-medium">Invoice</th>
              <th scope="col" className="pb-2 font-medium">Game</th>
              <th scope="col" className="pb-2 font-medium">Item</th>
              <th scope="col" className="pb-2 font-medium">Total</th>
              <th scope="col" className="pb-2 font-medium">Waktu</th>
              <th scope="col" className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((tx) => (
              <tr key={tx.invoice}>
                <td className="py-3 font-mono text-xs">{tx.invoice}</td>
                <td className="py-3">{tx.game?.name}</td>
                <td className="py-3 text-muted-foreground">{tx.product?.label}</td>
                <td className="py-3 font-medium">{formatRupiah(tx.total)}</td>
                <td className="py-3 text-xs text-muted-foreground">{formatDate(tx.createdAt)}</td>
                <td className="py-3">
                  <StatusBadge status={tx.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
