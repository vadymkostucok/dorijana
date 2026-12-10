import { loadMessages } from '@/i18n/messages'
import { localeFromPathSegment } from '@/i18n/routing'

export async function loadPageProps(
    localeSegment: string | undefined,
    pathname: string,
) {
    const locale = localeFromPathSegment(localeSegment)
    if (!locale) return undefined

    return {
        locale,
        messages: await loadMessages(locale),
        pathname,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }
}
