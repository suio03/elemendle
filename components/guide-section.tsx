'use client'
import { useEffect, useRef } from 'react'
import { useGameGuide } from '@/contexts/game-guide-context'
import HowToPlay from './how-to-play'
import Features from './features'
import Tips from './tips'
import Faq from './faq'
import { motion, AnimatePresence } from 'framer-motion'

function GuideContent() {
    return (
        <>
            <HowToPlay />
            <Features />
            <Tips />
            <Faq />
        </>
    )
}

// alwaysVisible keeps the guide in the server HTML so crawlers see real page content;
// the header help button then scrolls to it instead of toggling it.
export function GuideSection({ alwaysVisible = false }: { alwaysVisible?: boolean }) {
    const { isGuideVisible } = useGameGuide()
    const guideRef = useRef<HTMLDivElement | null>(null)
    const previousVisibleRef = useRef(isGuideVisible)

    useEffect(() => {
        const toggled = previousVisibleRef.current !== isGuideVisible
        previousVisibleRef.current = isGuideVisible
        const shouldScroll = alwaysVisible ? toggled : isGuideVisible
        if (!shouldScroll || !guideRef.current) return

        const timeoutId = window.setTimeout(() => {
            guideRef.current?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }, alwaysVisible ? 0 : 150)

        return () => window.clearTimeout(timeoutId)
    }, [alwaysVisible, isGuideVisible])

    if (alwaysVisible) {
        return (
            <div ref={guideRef} className="mt-8 scroll-mt-4">
                <GuideContent />
            </div>
        )
    }

    return (
        <AnimatePresence>
            {isGuideVisible && (
                <motion.div
                    ref={guideRef}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                >
                    <GuideContent />
                </motion.div>
            )}
        </AnimatePresence>
    )
}
