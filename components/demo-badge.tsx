import { cn } from '@/lib/utils'

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-warning',
        className,
      )}
    >
      DEMO
    </span>
  )
}

export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="note"
      className="flex gap-3 rounded-xl border border-warning/30 bg-warning/5 p-3 text-sm leading-relaxed text-warning/90"
    >
      <DemoBadge className="mt-0.5 h-fit shrink-0" />
      <p>{children}</p>
    </div>
  )
}
