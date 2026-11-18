import Image from 'next/image'
import Link from 'next/link'
import { type GameCatalogItem, formatRupiah, startingPrice } from '@/lib/data'

export function GameCard({ game }: { game: GameCatalogItem }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_8px_30px_-10px_var(--primary)]">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={game.image}
          alt={`Ilustrasi ${game.name}`}
          fill
          sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-md bg-background/80 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur">
          {game.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-3">
        <div>
          <h3 className="line-clamp-1 text-sm font-semibold md:text-base">{game.name}</h3>
          <p className="text-xs text-muted-foreground">Mulai {formatRupiah(startingPrice(game))}</p>
        </div>
        <Link
          href={`/game/${game.slug}`}
          className="bg-brand-gradient mt-auto flex h-10 items-center justify-center rounded-xl text-sm font-semibold text-white transition-opacity after:absolute after:inset-0 hover:opacity-90"
        >
          Top Up
          <span className="sr-only"> {game.name}</span>
        </Link>
      </div>
    </article>
  )
}
