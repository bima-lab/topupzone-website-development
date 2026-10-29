import { Logo } from '@/components/logo'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <Logo />
        <p className="max-w-md leading-relaxed">
          Website ini adalah versi demo. Pembayaran dan pengiriman top up belum aktif. TOPUPZONE tidak
          pernah meminta password atau kode OTP akun game kamu.
        </p>
      </div>
    </footer>
  )
}
