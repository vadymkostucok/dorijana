import { useEffect, useState } from 'react'
import { Box } from '@/components/ui/box'
import { Button } from '@/components/ui/button'
import { Logo } from '@/assets/logo/Logo'
import StaggeredMenu from '@/components/ui/StaggerMenu/StaggerMenu'
import { useAnimationsEnabled } from '@/contexts/animation-context'
import { lineExpand } from '@/lib/animations'
import { MotionBox } from '@/lib/motion-components'
import { motion, stagger, Variants } from 'motion/react'
import { useLenis } from '@/contexts/lenis-context'
import { useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { useLocale } from 'next-intl'
import { routing } from '@/i18n/routing'

const parentVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 1.2,
            ease: 'easeOut',
            delay: 1,
            delayChildren: stagger(0.3),
        },
    },
}

const menuItemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, ease: 'easeOut' },
    },
}
const MotionButton = motion.create(Button)

const NAV_CONFIG = [
    { key: 'identity' as const, link: '#about' },
    { key: 'services' as const, link: '#work' },
    { key: 'partners' as const, link: '#partners' },
    { key: 'quality' as const, link: '#quality' },
    { key: 'contact' as const, link: '#footer' },
]

const MotionLink = motion(Link)

const LocaleSwitcher = ({
    pathname,
    locale,
    className = '',
}: {
    pathname: string
    locale: string
    className?: string
}) => (
    <Box className={className}>
        {routing.locales.map((loc) => (
            <MotionLink
                key={loc}
                variants={menuItemVariants}
                whileHover="hover"
                href={pathname || '/'}
                locale={loc}
                className={`relative ml-5 text-sm font-medium transition-colors duration-200 ${
                    locale === loc
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                }`}
                aria-label={loc === 'cs' ? 'Čeština' : 'English'}
            >
                {loc.toUpperCase()}
                <motion.span
                    variants={lineExpand}
                    className="absolute left-0 -bottom-1 h-[1px] bg-white/50"
                />
            </MotionLink>
        ))}
    </Box>
)

export const Header = () => {
    const t = useTranslations('common.nav')
    const animationsEnabled = useAnimationsEnabled()
    const { scrollTo } = useLenis()
    const [scrolled, setScrolled] = useState(false)
    const locale = useLocale()
    const pathname = usePathname()
    const isHome = pathname === '/'

    const menuItems = NAV_CONFIG.map(({ key, link }) => ({
        label: t(key),
        ariaLabel: t('ariaHome'),
        link,
    }))

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleNavClick = (target: string) => {
        scrollTo(target)
    }

    return (
        <motion.header
            variants={parentVariants}
            initial="hidden"
            animate={animationsEnabled ? 'visible' : 'hidden'}
            className={`lenis-prevent fixed top-0 left-0 w-full flex justify-between items-center px-10 py-5 z-50 
                transition-colors duration-300
                ${scrolled ? 'bg-background backdrop-blur-md' : 'bg-transparent'}`}
        >
            <MotionBox variants={menuItemVariants}>
                <Link
                    href="/"
                    aria-label={t('ariaHome')}
                    className="cursor-pointer"
                >
                    <Logo className="size-10" />
                </Link>
            </MotionBox>

            {isHome ? (
                <>
                    <Box className="hidden lg:flex items-center gap-5">
                        {menuItems.map((item) => (
                            <MotionButton
                                variants={menuItemVariants}
                                key={item.label}
                                variant="link"
                                size="link"
                                whileHover="hover"
                                className="relative"
                                onClick={() => handleNavClick(item.link)}
                            >
                                {item.label}
                                <motion.span
                                    variants={lineExpand}
                                    className="absolute left-0 -bottom-1 h-[1px] bg-white/50"
                                />
                            </MotionButton>
                        ))}
                        <LocaleSwitcher
                            pathname={pathname}
                            locale={locale}
                            className="hidden lg:flex gap-5 items-center border-l border-white/50"
                        />
                    </Box>

                    <Box className="lg:hidden z-50">
                        <StaggeredMenu
                            menuItems={menuItems}
                            variants={menuItemVariants}
                            accentColor="#737373"
                        />
                    </Box>
                </>
            ) : (
                <LocaleSwitcher
                    pathname={pathname}
                    locale={locale}
                    className="flex items-center"
                />
            )}
        </motion.header>
    )
}
