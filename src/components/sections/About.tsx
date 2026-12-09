import { Box } from '@/components/ui/box'
import VideoPlayer from '@/components/VideoPlayer'
import { useAnimationsEnabled } from '@/contexts/animation-context'
import {
    fadeInStagger,
    slideUp,
    slideFromLeft,
    slideFromRight,
} from '@/lib/animations'
import { MotionBox, MotionH3, MotionP } from '@/lib/motion-components'
import { useTranslations } from 'next-intl'

const ABOUT_GRID_CLASSES = [
    'px-10 lg:px-0 pt-10',
    'px-10 lg:px-0 pt-10',
    'px-10 lg:px-0 pt-10 hidden lg:block lg:justify-self-end',
]

export const About = () => {
    const t = useTranslations('about')
    const animationsEnabled = useAnimationsEnabled()
    const gridTexts = t.raw('grid') as string[]

    return (
        <MotionBox
            variants={fadeInStagger}
            initial="hidden"
            whileInView={animationsEnabled ? 'visible' : 'hidden'}
            viewport={{ once: true, amount: 0.2 }}
            className="pb-10"
        >
            <MotionBox
                variants={slideUp}
                id="about"
                className="w-full lg:px-32 xl:px-60 grid grid-cols-2 lg:grid-cols-3 gap-10"
            >
                {gridTexts.map((text, i) => (
                    <Box key={text} className={ABOUT_GRID_CLASSES[i] ?? ''}>
                        {text}
                    </Box>
                ))}
            </MotionBox>
            <MotionBox className="w-full lg:px-32 xl:px-60 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <MotionH3
                    variants={slideFromLeft}
                    className="hidden lg:block px-10 lg:px-0 py-10"
                >
                    {t('whoWeAre')}
                </MotionH3>
                <MotionH3
                    variants={slideFromRight}
                    className="px-10 lg:px-0 pt-10 lg:col-span-2 lg:text-justify"
                >
                    {t('paragraph1')}
                </MotionH3>
                <MotionP
                    variants={slideFromLeft}
                    className="px-10 lg:px-0 lg:col-start-2 lg:text-justify"
                >
                    {t('paragraph2')}
                </MotionP>
                <MotionP
                    variants={slideFromRight}
                    className="px-10 lg:pl-10 lg:pr-0 lg:col-start-3 lg:text-justify"
                >
                    {t('paragraph3')}
                </MotionP>
            </MotionBox>
            <Box className="relative w-full h-[50vh] bg-black/35">
                <VideoPlayer
                    src="/video3/master.m3u8"
                    autoPlay
                    loop
                    className="absolute top-0 left-0 -z-1 w-full h-full object-cover"
                />
            </Box>
        </MotionBox>
    )
}
