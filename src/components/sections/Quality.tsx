import { Box } from '@/components/ui/box'
import { H3, P } from '@/components/ui/typography'
import VideoPlayer from '@/components/VideoPlayer'
import { useAnimationsEnabled } from '@/contexts/animation-context'
import {
    fadeInStagger,
    slideUp,
    slideFromLeft,
    slideFromRight,
} from '@/lib/animations'
import { MotionBox, MotionH3 } from '@/lib/motion-components'
import { useTranslations } from 'next-intl'

const QUALITY_GRID_CLASSES = [
    'px-10 lg:px-0 pt-10',
    'px-10 lg:px-0 pt-10',
    'px-10 lg:px-0 pt-10 hidden lg:block lg:justify-self-end',
]

export const Quality = () => {
    const t = useTranslations('quality')
    const animationsEnabled = useAnimationsEnabled()
    const gridTexts = t.raw('grid') as string[]
    const cardData = t.raw('cards') as Array<{ title: string; text: string }>

    return (
        <MotionBox
            id="quality"
            variants={fadeInStagger}
            initial="hidden"
            whileInView={animationsEnabled ? 'visible' : 'hidden'}
            viewport={{ once: true, amount: 0.2 }}
            className="pb-10"
        >
            <MotionBox
                variants={slideUp}
                className="w-full lg:px-32 xl:px-60 grid grid-cols-2 lg:grid-cols-3 gap-10"
            >
                {gridTexts.map((text, i) => (
                    <Box key={text} className={QUALITY_GRID_CLASSES[i] ?? ''}>
                        {text}
                    </Box>
                ))}
            </MotionBox>

            <MotionBox className="w-full lg:px-32 xl:px-60 pb-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <MotionH3
                    variants={slideFromLeft}
                    className="hidden lg:block px-10 lg:px-0 py-10"
                >
                    {t('title')}
                </MotionH3>
                <MotionH3
                    variants={slideFromRight}
                    className="px-10 lg:px-0 pt-10 lg:col-span-2 lg:text-justify"
                >
                    {t('intro')}
                </MotionH3>
                <MotionBox
                    variants={slideFromLeft}
                    className="px-10 lg:px-0 flex flex-col gap-4 lg:col-start-2"
                >
                    <H3>{cardData[0].title}</H3>
                    <P className="text-justify">{cardData[0].text}</P>
                </MotionBox>
                <MotionBox
                    variants={slideFromRight}
                    className="px-10 lg:px-0 flex flex-col gap-4 lg:col-start-3"
                >
                    <H3>{cardData[1].title}</H3>
                    <P className="text-justify">{cardData[1].text}</P>
                </MotionBox>
                {/* TODO: Think of how to add more content */}
                {/* <MotionBox
                    variants={slideFromLeft}
                    className="px-10 lg:px-0 flex flex-col gap-4 lg:col-span-2 lg:col-start-2"
                >
                    <H3>{cardData[2].title}</H3>
                    <P className="text-justify">{cardData[2].text}</P>
                </MotionBox> */}
            </MotionBox>

            <Box className="relative w-full h-[50vh] bg-black/35">
                <VideoPlayer
                    src="/video5/master.m3u8"
                    autoPlay
                    loop
                    className="absolute top-0 left-0 -z-1 w-full h-full object-cover"
                />
            </Box>
        </MotionBox>
    )
}
