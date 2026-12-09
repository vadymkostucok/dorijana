import { Box } from '@/components/ui/box'
import {
    H3,
    TypographyMuted,
    TypographySmall,
} from '@/components/ui/typography'
import { useAnimationsEnabled } from '@/contexts/animation-context'
import { useLenis } from '@/contexts/lenis-context'
import { lineExpand } from '@/lib/animations'
import { MotionBox } from '@/lib/motion-components'
import { motion, Variants } from 'motion/react'
import { useTranslations } from 'next-intl'

type IntroCard = {
    numeration: string
    title: string
    description: string
    link: string
}

const parentVariants: Variants = {
    hidden: { y: 260 },
    visible: {
        y: 0,
        transition: {
            duration: 1.2,
            ease: 'easeOut',
            delay: 0.6,
        },
    },
}

const staggerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            delayChildren: 1.8,
            staggerChildren: 0.2,
        },
    },
}

const childVariants: Variants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: 'easeOut',
        },
    },
}

export const Intro = () => {
    const t = useTranslations('intro')
    const cardsConfig = t.raw('cards') as IntroCard[]
    const { scrollTo } = useLenis()
    const animationsEnabled = useAnimationsEnabled()

    const handleNavClick = (target: string) => {
        scrollTo(target)
    }

    return (
        <MotionBox
            id="intro"
            variants={parentVariants}
            initial="hidden"
            animate={animationsEnabled ? 'visible' : 'hidden'}
            className="-mt-52 mr-16 lg:mr-32 xl:mr-60"
        >
            <MotionBox
                variants={staggerVariants}
                className="lg:pl-32 xl:pl-60 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10 bg-background text-foreground"
            >
                {cardsConfig.map((card) => (
                    <MotionBox
                        variants={childVariants}
                        key={card.numeration}
                        className="px-10 lg:px-0 pt-20 pb-10"
                    >
                        <Box
                            className="cursor-pointer w-fit group"
                            onClick={() => handleNavClick(card.link)}
                        >
                            <motion.div
                                className="relative inline-block"
                                initial="hidden"
                                whileHover="hover"
                            >
                                <TypographySmall className="pb-2">
                                    {card.numeration}
                                </TypographySmall>

                                <H3>{card.title}</H3>

                                <TypographyMuted className="group-hover:text-primary duration-200">
                                    {card.description}
                                </TypographyMuted>
                                {/* Arrow line */}
                                <motion.span
                                    variants={lineExpand}
                                    className="absolute left-0 -bottom-1 h-[1px] bg-primary"
                                />
                            </motion.div>
                        </Box>
                    </MotionBox>
                ))}
            </MotionBox>
        </MotionBox>
    )
}
