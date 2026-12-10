import { match } from '@formatjs/intl-localematcher'
import { defineMiddleware } from 'astro:middleware'
import Negotiator from 'negotiator'
import {
    addLocalePrefix,
    findLocale,
    hasLocalePrefix,
    LOCALE_COOKIE,
    removeLocalePrefix,
    routing,
} from '@/i18n/routing'

const UNLOCALIZED_PATH = /^\/(api|_next|_vercel|_astro|_image|.*\..*)/
const REDIRECT_STATUS = 307

const localsOfHandledRequests = new WeakSet<App.Locals>()

function localeFromAcceptLanguage(headers: Headers) {
    const acceptLanguage = headers.get('accept-language') || undefined
    const languages = new Negotiator({ headers: { 'accept-language': acceptLanguage } }).languages()
    try {
        return findLocale(match(languages, routing.locales, routing.defaultLocale))
    } catch {
        return undefined
    }
}

function matchLocalePrefix(pathname: string) {
    for (const locale of routing.locales) {
        if (hasLocalePrefix(pathname, locale)) return { locale, isExact: true }
        if (hasLocalePrefix(pathname.toLowerCase(), locale)) return { locale, isExact: false }
    }
}

function removeTrailingSlash(pathname: string) {
    return pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

function alternateLinks(unprefixedPathname: string, request: Request, requestUrl: URL) {
    const { headers } = request
    const baseUrl = new URL(requestUrl)
    const host = headers.get('x-forwarded-host') ?? headers.get('host')
    if (host) {
        baseUrl.port = ''
        baseUrl.host = host
    }
    baseUrl.protocol = headers.get('x-forwarded-proto') ?? baseUrl.protocol

    const link = (pathname: string, hreflang: string) =>
        `<${new URL(pathname, baseUrl)}>; rel="alternate"; hreflang="${hreflang}"`
    const localeLinks = routing.locales.map((locale) =>
        link(locale === routing.defaultLocale ? unprefixedPathname : addLocalePrefix(unprefixedPathname, locale), locale),
    )
    return [...localeLinks, link(unprefixedPathname, 'x-default')].join(', ')
}

export const onRequest = defineMiddleware(async (context, next) => {
    const isRewriteOfHandledRequest = localsOfHandledRequests.has(context.locals)
    localsOfHandledRequests.add(context.locals)
    const { pathname } = context.url
    if (isRewriteOfHandledRequest || UNLOCALIZED_PATH.test(pathname)) return next()

    const prefixMatch = matchLocalePrefix(pathname)
    const cookieValue = context.cookies.get(LOCALE_COOKIE)?.value
    const acceptLanguageLocale = localeFromAcceptLanguage(context.request.headers)
    const locale = prefixMatch?.locale ?? findLocale(cookieValue) ?? acceptLanguageLocale ?? routing.defaultLocale

    const isCookieOutdated = context.cookies.has(LOCALE_COOKIE)
        ? cookieValue !== locale
        : acceptLanguageLocale !== locale
    if (isCookieOutdated) {
        context.cookies.set(LOCALE_COOKIE, locale, { path: '/', sameSite: 'lax' })
    }

    const unprefixedPathname = removeTrailingSlash(
        prefixMatch ? removeLocalePrefix(pathname, prefixMatch.locale) : pathname,
    )
    const redirectTo = (target: string) => {
        const location = new URL(`${target}${context.url.search}`, context.url)
        return context.redirect(`${location.pathname}${location.search}`, REDIRECT_STATUS)
    }
    const isDefaultLocale = locale === routing.defaultLocale

    if (!prefixMatch && !isDefaultLocale) return redirectTo(addLocalePrefix(unprefixedPathname, locale))
    if (prefixMatch && !prefixMatch.isExact) return redirectTo(addLocalePrefix(unprefixedPathname, prefixMatch.locale))
    if (prefixMatch && isDefaultLocale) return redirectTo(unprefixedPathname)

    const response = await next()
    response.headers.set('Link', alternateLinks(unprefixedPathname, context.request, context.url))
    return response
})
