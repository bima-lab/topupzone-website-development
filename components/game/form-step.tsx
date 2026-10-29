export function FormStep({
  step,
  title,
  badge,
  children,
}: {
  step: number
  title: string
  badge?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 md:p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="bg-brand-gradient flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white">
          {step}
        </span>
        <h2 className="text-base font-semibold md:text-lg">{title}</h2>
        {badge && <span className="ml-auto">{badge}</span>}
      </div>
      {children}
    </section>
  )
}
