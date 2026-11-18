import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import { fetchGames } from '@/lib/data'
import { TopUpForm } from '@/components/game/top-up-form'

export async function generateStaticParams() {
  const games = await fetchGames()
  return games.map((game) => ({ slug: game.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const games = await fetchGames()
  const game = games.find((item) => item.slug === slug)

  return {
    title: game ? `Top Up ${game.name}` : 'Game tidak ditemukan',
  }
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const games = await fetchGames()
  const game = games.find((item) => item.slug === slug)
  if (!game) notFound()

  return (
    <main className="mx-auto max-w-6xl px-4 pt-4 md:pt-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
        Kembali ke katalog
      </Link>

      <div className="mt-4 grid gap-6 md:grid-cols-[300px_1fr] md:items-start md:gap-8">
        <aside className="md:sticky md:top-24">
          <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3 md:flex-col md:items-stretch md:p-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl md:aspect-square md:size-auto">
              <Image
                src={game.image}
                alt={`Ilustrasi ${game.name}`}
                fill
                priority
                sizes="(min-width: 768px) 300px, 80px"
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold md:text-2xl">{game.name}</h1>
              <p className="text-sm text-muted-foreground">{game.publisher}</p>
              <p className="mt-1 inline-block rounded-md bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                {game.category}
              </p>
            </div>
          </div>
        </aside>

        <TopUpForm slug={game.slug} products={game.products} />
      </div>
    </main>
  )
}
