import { HeroSection } from '@/components/home/hero-section'
import { GameCatalog } from '@/components/home/game-catalog'
import { FeatureList } from '@/components/home/feature-list'
import { fetchGames } from '@/lib/data'

export default async function HomePage() {
  const allGames = await fetchGames()

const games = allGames.map(
  ({ slug, name, publisher, category, image, products }) => ({
    slug,
    name,
    publisher,
    category,
    image,
    products,
  }),
)

  return (
    <main>
      <HeroSection />
      <GameCatalog games={games} />
      <FeatureList />
    </main>
  )
}