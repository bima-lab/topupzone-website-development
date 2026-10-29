import type { TransactionStatus } from '@/lib/data'
import { cn } from '@/lib/utils'

const styles: Record<TransactionStatus, string> = {
  Berhasil: 'bg-success/10 text-success border-success/30',
  Diproses: 'bg-primary/10 text-primary border-primary/30',
  'Menunggu Pembayaran': 'bg-warning/10 text-warning border-warning/30',
  Gagal: 'bg-destructive/10 text-destructive border-destructive/30',
}

export function StatusBadge({ status }: { status: TransactionStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        styles[status],
      )}
    >
      {status}
    </span>
  )
}
