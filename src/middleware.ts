import { match } from '@formatjs/intl-localematcher'
import { defineMiddleware } from 'astro:middleware'
import Negotiator from 'negotiator'
import { LOCALE_COOKIE, routing } from '@/i18n/routing'

const UNLOCALIZED_PATH = /^\/(api|_next|_vercel|_astro|_image|.*\..*)/
const REDIRECT_STATUS = 307

const localsOfHandledRequests = new WeakSet<App.Locals>()

function findLocale(value: string | undefined) {
    return routing.locales.find((locale) => locale === value)
}

function localeFromAcceptLanguage(headers: Headers) {
    const acceptLanguage = headers.get('accept-language') || undefined
    const languages = new Negotiator({ headers: { 'accept-language': acceptLanguage } }).languages()
    try {
        return findLocale(match(languages, routing.locales, routing.defaultLocale))
    } catch {
        return undefined
    }
}

function hasPrefix(pathname: string, prefix: string) {
    return pathname === prefix || pathname.startsWith(`${prefix}/`)
}

function matchLocalePrefix(pathname: string) {
    for (const locale of routing.locales) {
        const prefix = `/${locale}`
        if (hasPrefix(pathname, prefix)) return { locale, prefix, isExact: true }
        if (hasPrefix(pathname.toLowerCase(), prefix)) return { locale, prefix, isExact: false }
    }
}

function removeTrailingSlash(pathname: string) {
    return pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
}

function addPrefix(prefix: string, pathname: string) {
    return pathname === '/' ? prefix : `${prefix}${pathname}`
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
        link(locale === routing.defaultLocale ? unprefixedPathname : addPrefix(`/${locale}`, unprefixedPathname), locale),
    )
    return [...localeLinks, link(unprefixedPathname, 'x-default')].join(', ')
}

export const onRequest = defineMiddleware(async (context, next) => {
    const isRewriteOfHandledRequest = localsOfHandledRequests.has(context.locals)
    localsOfHandledRequests.add(context.locals)
    if (isRewriteOfHandledRequest || UNLOCALIZED_PATH.test(context.url.pathname)) return next()

    let pathname: string
    try {
        pathname = decodeURI(context.url.pathname).replace(/\\/g, '%5C').replace(/\/+/g, '/')
    } catch {
        return next()
    }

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
        prefixMatch ? pathname.slice(prefixMatch.prefix.length) || '/' : pathname,
    )
    const redirectTo = (target: string) => {
        const location = new URL(`${target}${context.url.search}`, context.url)
        return context.redirect(`${location.pathname}${location.search}`, REDIRECT_STATUS)
    }
    const isDefaultLocale = locale === routing.defaultLocale

    if (!prefixMatch && !isDefaultLocale) return redirectTo(addPrefix(`/${locale}`, unprefixedPathname))
    if (prefixMatch && !prefixMatch.isExact) return redirectTo(addPrefix(prefixMatch.prefix, unprefixedPathname))
    if (prefixMatch && isDefaultLocale) return redirectTo(unprefixedPathname)

    const response = await next()
    response.headers.set('Link', alternateLinks(unprefixedPathname, context.request, context.url))
    return response
})
