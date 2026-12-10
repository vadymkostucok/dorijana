import { ComponentProps, MouseEvent } from 'react'
import { useLocale } from 'use-intl'
import { useFullPathname } from '@/contexts/pathname-context'
import {
    addLocalePrefix,
    hasLocalePrefix,
    LOCALE_COOKIE,
    removeLocalePrefix,
    routing,
    type Locale,
} from './routing'

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & {
    href: string
    locale?: Locale
}

function localizeHref(href: string, locale: Locale, forcePrefix: boolean) {
    const isLocalizable = href.startsWith('/')
    const shouldPrefix = forcePrefix || locale !== routing.defaultLocale
    if (!isLocalizable || !shouldPrefix) return href
    return addLocalePrefix(href, locale)
}

export function Link({ href, locale, onClick, ...rest }: LinkProps) {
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
            href={localizeHref(href, locale ?? currentLocale, locale != null)}
            hrefLang={isChangingLocale ? locale : undefined}
            onClick={handleClick}
            {...rest}
        />
    )
}

export function usePathname() {
    const pathname = useFullPathname()
    const locale = useLocale()
    return hasLocalePrefix(pathname, locale) ? removeLocalePrefix(pathname, locale) : pathname
}
