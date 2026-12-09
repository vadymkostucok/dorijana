'use client'
import { useEffect, useState } from 'react'
import { Loader } from '@/components/Loader'
import { Header } from '@/components/sections/Header'
import { Landing } from '@/components/sections/Landing/Landing'
import { Intro } from '@/components/sections/Intro'
import { About } from '@/components/sections/About'
import { Work } from '@/components/sections/Work'
import { Partners } from '@/components/sections/Partners'
import { Quality } from '@/components/sections/Quality'
import { Projects } from '@/components/sections/Project/Projects'
import { Footer } from '@/components/sections/Footer'
import { AnimationProvider } from '@/contexts/animation-context'
import { LenisProvider } from '@/contexts/lenis-context'
import { useDisableScroll } from '@/hooks/useDisableScroll'

function Content({ mounted }: { mounted: boolean }) {
    useDisableScroll(mounted)
    return (
        <AnimationProvider enabled={!mounted}>
            <Header />
            <Landing />
            <Intro />
            <About />
            <Work />
            <Partners />
            <Quality />
            <Projects />
            <Footer />
        </AnimationProvider>
    )
}

export default function Home() {
    const [mounted, setMounted] = useState(true)
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const t = setTimeout(() => setVisible(false), 1300)
        return () => clearTimeout(t)
    }, [])

    return (
        <div className="font-sans relative overflow-hidden">
            {mounted && (
                <Loader visible={visible} onFinish={() => setMounted(false)} />
            )}
            <LenisProvider>
                <Content mounted={mounted} />
            </LenisProvider>
        </div>
    )
}
