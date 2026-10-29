import Image from 'next/image'
import { ShieldCheck, Zap } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 md:pb-28 md:pt-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <Zap className="size-3.5" aria-hidden="true" />
          Proses kilat, harga bersahabat
        </p>
        <h1 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          Top Up Game Favoritmu, <span className="text-brand-gradient">Cepat dan Praktis</span>
        </h1>
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          Cukup masukkan ID akun, pilih nominal, lalu bayar. Tanpa login, tanpa password, tanpa ribet.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground md:text-sm">
          <li className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-success" aria-hidden="true" />
            Tidak perlu password akun
          </li>
          <li className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-success" aria-hidden="true" />
            Tidak pernah minta OTP
          </li>
        </ul>
      </div>
    </section>
  )
}
