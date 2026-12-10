export const routing = {
    locales: ['cs', 'en', 'ru'],
    defaultLocale: 'cs',
} as const

export const LOCALE_COOKIE = 'NEXT_LOCALE'

export type Locale = (typeof routing.locales)[number]

export function findLocale(value: string | undefined) {
    return routing.locales.find((locale) => locale === value)
}

export function localeFromPathSegment(segment: string | undefined) {
    if (segment === undefined) return routing.defaultLocale
    return findLocale(segment)
}

const ROOT_PATH_WITH_OPTIONAL_QUERY = /^\/(\?.*)?$/

export function hasLocalePrefix(pathname: string, locale: Locale) {
    const prefix = `/${locale}`
    return pathname === prefix || pathname.startsWith(`${prefix}/`)
}

export function removeLocalePrefix(pathname: string, locale: Locale) {
    return pathname.slice(`/${locale}`.length) || '/'
}

export function addLocalePrefix(path: string, locale: Locale) {
    const pathAfterPrefix = ROOT_PATH_WITH_OPTIONAL_QUERY.test(path) ? path.slice(1) : path
    return `/${locale}${pathAfterPrefix}`
}
