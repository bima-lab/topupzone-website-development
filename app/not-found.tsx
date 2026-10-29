import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4 py-20 text-center">
      <p className="font-heading text-5xl font-bold text-brand-gradient">404</p>
      <h1 className="mt-3 text-xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-muted-foreground">Game atau halaman yang kamu cari tidak tersedia.</p>
      <Link
        href="/"
        className="bg-brand-gradient mt-6 inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold text-white"
      >
        Kembali ke Beranda
      </Link>
    </main>
  )
}
