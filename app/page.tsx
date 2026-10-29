import { HeroSection } from '@/components/home/hero-section'
import { GameCatalog } from '@/components/home/game-catalog'
import { FeatureList } from '@/components/home/feature-list'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <GameCatalog />
      <FeatureList />
    </main>
  )
}
