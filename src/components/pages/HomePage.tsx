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
import type { OptimizedImage } from '@/components/sections/Project/projects-data'
import { Footer } from '@/components/sections/Footer'
import { AnimationProvider } from '@/contexts/animation-context'
import { LenisProvider } from '@/contexts/lenis-context'
import { useDisableScroll } from '@/hooks/useDisableScroll'
import { PageProviders, type PageProps } from './PageProviders'

type ProjectImages = ReadonlyArray<OptimizedImage>

function Content({
    mounted,
    projectImages,
}: {
    mounted: boolean
    projectImages: ProjectImages
}) {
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
            <Projects images={projectImages} />
            <Footer />
        </AnimationProvider>
    )
}

export function HomePage({
    projectImages,
    ...pageProps
}: PageProps & { projectImages: ProjectImages }) {
    const [mounted, setMounted] = useState(true)
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        const t = setTimeout(() => setVisible(false), 1300)
        return () => clearTimeout(t)
    }, [])

    return (
        <PageProviders {...pageProps}>
            <div className="font-sans relative overflow-hidden">
                {mounted && (
                    <Loader
                        visible={visible}
                        onFinish={() => setMounted(false)}
                    />
                )}
                <LenisProvider>
                    <Content mounted={mounted} projectImages={projectImages} />
                </LenisProvider>
            </div>
        </PageProviders>
    )
}
