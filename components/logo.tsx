import Link from 'next/link'
import { Zap } from 'lucide-react'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="TOPUPZONE beranda">
      <span className="bg-brand-gradient flex size-8 items-center justify-center rounded-lg shadow-[0_0_20px_-4px_var(--primary)]">
        <Zap className="size-4.5 fill-white text-white" aria-hidden="true" />
      </span>
      <span className="font-heading text-lg font-bold tracking-tight">
        TOPUP<span className="text-brand-gradient">ZONE</span>
      </span>
    </Link>
  )
}
