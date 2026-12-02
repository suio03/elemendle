import GameHeader from '@/components/game-header'
import GameBoard from '@/components/game-board'
import Footer from '@/components/footer'
import AdventSquadPromo from '@/components/adventsquad-promo'
import { GameGuideProvider } from '@/contexts/game-guide-context'
import { GuideSection } from '@/components/guide-section'
export default function Home() {
    return (
        <GameGuideProvider>
            <main className="min-h-screen relative p-4">
                <GameHeader />
                <AdventSquadPromo slot="top" />
                <GameBoard />
                <GuideSection alwaysVisible />
                <Footer />
            </main>
        </GameGuideProvider>
    )
}
