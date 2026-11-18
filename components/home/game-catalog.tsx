'use client'

import { useState } from 'react'
import { Search, X } from 'lucide-react'
import type { GameCatalogItem } from '@/lib/data'
import { GameCard } from '@/components/home/game-card'

export function GameCatalog({ games }: { games: GameCatalogItem[] }) {
  const [query, setQuery] = useState('')
  const normalized = query.trim().toLowerCase()
  const results = normalized
    ? games.filter(
        (game) =>
          game.name.toLowerCase().includes(normalized) ||
          game.publisher.toLowerCase().includes(normalized) ||
          game.category.toLowerCase().includes(normalized),
      )
    : games

  return (
    <section aria-labelledby="catalog-title" className="relative mx-auto -mt-10 max-w-6xl px-4">
      <div role="search" className="relative">
        <label htmlFor="game-search" className="sr-only">
          Cari game
        </label>
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="game-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari game, contoh: Mobile Legends"
          autoComplete="off"
          className="h-14 w-full rounded-2xl border border-input bg-card/95 pl-12 pr-12 text-base shadow-2xl shadow-primary/10 backdrop-blur placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Hapus pencarian"
            className="absolute right-3 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-8 flex items-end justify-between gap-4">
        <h2 id="catalog-title" className="text-xl font-bold md:text-2xl">
          Game Populer
        </h2>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {results.length} game
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {results.map((game) => (
            <li key={game.slug}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-border p-8 text-center">
          <p className="font-medium">Game tidak ditemukan</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba kata kunci lain, misalnya &quot;Free Fire&quot; atau &quot;Roblox&quot;.
          </p>
        </div>
      )}
    </section>
  )
}
