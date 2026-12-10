export const routing = {
    locales: ['cs', 'en', 'ru'],
    defaultLocale: 'cs',
} as const

export const LOCALE_COOKIE = 'NEXT_LOCALE'

export type Locale = (typeof routing.locales)[number]

export function localeFromPathSegment(segment: string | undefined) {
    if (segment === undefined) return routing.defaultLocale
    return routing.locales.find((locale) => locale === segment)
}
