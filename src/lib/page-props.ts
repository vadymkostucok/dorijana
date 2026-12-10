import type { Locale } from '@/i18n/routing'

export async function loadPageProps(locale: Locale, pathname: string) {
    const baseMessages = (await import(`../messages/${locale}.json`)).default
    const termsData = (await import(`../messages/terms-${locale}.json`)).default as {
        sections: Array<{ title: string; clauses: Array<{ id: string; content: string; subItems?: string[] }> }>
    }

    return {
        locale,
        messages: {
            ...baseMessages,
            terms: {
                ...(baseMessages as { terms?: { pageTitle: string } }).terms,
                sections: termsData.sections,
            },
        },
        pathname,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }
}
