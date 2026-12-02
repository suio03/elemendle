'use client'
import { useEffect, useState } from 'react'
import { trackEvent } from '@/lib/analytics'

// Seasonal cross-promo for Advent Squad, our collaborative advent calendar. Hides itself on Dec 25 (visitor's local time).
const END = new Date(2026, 11, 25)
const URL = 'https://adventsquad.com/'
const TILES: [string, string][] = [['1', 'bg-[#2f9e5b]'], ['7', 'bg-[#d9a933]'], ['16', 'bg-[#2f9e5b]'], ['24', 'bg-[#c2283b]']]

export default function AdventSquadPromo({ slot }: { slot: 'top' | 'result' }) {
    const [show, setShow] = useState(false)
    useEffect(() => setShow(new Date() < END), [])
    if (!show) return null
    const onClick = () => trackEvent('promo_clicked', { target: 'adventsquad', slot })

    const tiles = (
        <span className="flex shrink-0 gap-1" aria-hidden="true">
            {TILES.map(([l, c]) => (
                <span key={l} className={`${c} grid h-8 w-8 place-items-center rounded text-lg font-bold text-white`}>{l}</span>
            ))}
        </span>
    )

    if (slot === 'top') {
        return (
            <a href={URL} target="_blank" rel="noopener" onClick={onClick}
                className="mx-auto mb-4 flex w-full max-w-xl items-center gap-3 rounded-xl border border-[#c2283b]/70 bg-gradient-to-r from-[#3a0f16] to-[#0f2b22] px-4 py-3 text-white transition-colors hover:border-[#e2b24a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#73B9FF]">
                {tiles}
                <span className="flex-1 text-left leading-snug">
                    <span className="block font-bold">New: Advent Squad 🎁</span>
                    <span className="block text-sm text-slate-300">Make a free advent calendar with friends</span>
                </span>
                <span className="whitespace-nowrap font-semibold text-[#e2b24a]">Start →</span>
            </a>
        )
    }

    return (
        <div className="mt-4 rounded-xl border border-[#c2283b]/70 bg-gradient-to-br from-[#3a0f16] to-[#0f2b22] p-5 text-center text-white">
            <div className="mb-3 flex justify-center">{tiles}</div>
            <p className="text-lg font-bold">Done for today? Start an advent calendar with friends 🎄</p>
            <p className="mt-1 text-sm text-slate-300">Free, no sign-up. Share one link, friends add messages behind 24 doors, and you open one a day until Christmas.</p>
            <a href={URL} target="_blank" rel="noopener" onClick={onClick}
                className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-[#c2283b] px-6 font-bold text-white hover:bg-[#a01f30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#73B9FF]">
                Start a free calendar →
            </a>
        </div>
    )
}
