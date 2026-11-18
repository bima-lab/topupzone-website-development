import { formatRupiah, games, type resolveTransaction } from '@/lib/data'

type Tx = ReturnType<typeof resolveTransaction>

export function SalesByGame({ transactions }: { transactions: Tx[] }) {
  const rows = games
    .map((game) => ({
      name: game.name,
      total: transactions
        .filter((tx) => tx.gameSlug === game.slug && tx.status !== 'Gagal')
        .reduce((sum, tx) => sum + tx.total, 0),
    }))
    .sort((a, b) => b.total - a.total)
  const max = Math.max(...rows.map((row) => row.total), 1)

  return (
    <section aria-labelledby="sales-title" className="rounded-2xl border border-border bg-card p-4 md:p-5">
      <h2 id="sales-title" className="text-base font-semibold">
        Penjualan per Game
      </h2>
      <ul className="mt-4 flex flex-col gap-3.5">
        {rows.map((row) => (
          <li key={row.name}>
            <div className="flex justify-between gap-2 text-sm">
              <span>{row.name}</span>
              <span className="text-muted-foreground">{formatRupiah(row.total)}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
              <div
                className="bg-brand-gradient h-full rounded-full"
                style={{ width: `${Math.max((row.total / max) * 100, row.total ? 4 : 0)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
