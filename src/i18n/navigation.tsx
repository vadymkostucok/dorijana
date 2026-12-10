import { ComponentProps, MouseEvent } from 'react'
import { useLocale } from 'use-intl'
import { useFullPathname } from '@/contexts/pathname-context'
import { routing, type Locale } from './routing'

const LOCALE_COOKIE = 'NEXT_LOCALE'

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & {
    href: string
    locale?: Locale
}

function localizeHref(href: string, locale: Locale, forcePrefix: boolean) {
    const isLocalizable = href.startsWith('/')
    const shouldPrefix = forcePrefix || locale !== routing.defaultLocale
    if (!isLocalizable || !shouldPrefix) return href
    const pathname = /^\/(\?.*)?$/.test(href) ? href.slice(1) : href
    return `/${locale}${pathname}`
}

export function Link({ href, locale, onClick, ref, ...rest }: LinkProps) {
    const currentLocale = useLocale()
    const isChangingLocale = locale != null && locale !== currentLocale

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (isChangingLocale) {
            document.cookie = `${LOCALE_COOKIE}=${locale};sameSite=lax;path=/;`
        }
        onClick?.(event)
    }

    return (
        <a
            ref={ref}
            href={localizeHref(href, locale ?? currentLocale, locale != null)}
            hrefLang={isChangingLocale ? locale : undefined}
            onClick={handleClick}
            {...rest}
        />
    )
}

export function usePathname() {
    const pathname = useFullPathname()
    const prefix = `/${useLocale()}`
    const isPrefixed = pathname === prefix || pathname.startsWith(`${prefix}/`)
    return isPrefixed ? pathname.slice(prefix.length) || '/' : pathname
}
