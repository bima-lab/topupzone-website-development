import { CreditCard, Gamepad2, ReceiptText, UserRound } from 'lucide-react'

const steps = [
  { icon: Gamepad2, title: 'Pilih game', text: 'Temukan game favoritmu di katalog.' },
  { icon: UserRound, title: 'Masukkan ID', text: 'Cukup User ID, tanpa password.' },
  { icon: CreditCard, title: 'Pilih nominal', text: 'Harga jelas, lalu pilih pembayaran.' },
  { icon: ReceiptText, title: 'Cek pesanan', text: 'Pantau status dengan nomor invoice.' },
]

export function FeatureList() {
  return (
    <section aria-labelledby="how-title" className="mx-auto mt-14 max-w-6xl px-4">
      <h2 id="how-title" className="text-xl font-bold md:text-2xl">
        Cara Top Up
      </h2>
      <ol className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <step.icon className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-2xl font-bold text-muted-foreground/30">
                {index + 1}
              </span>
            </div>
            <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
