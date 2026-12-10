import type { Locale } from './routing'

export async function loadMessages(locale: Locale) {
    const baseMessages = (await import(`../messages/${locale}.json`)).default
    const termsData = (await import(`../messages/terms-${locale}.json`)).default as {
        sections: Array<{ title: string; clauses: Array<{ id: string; content: string; subItems?: string[] }> }>
    }

    return {
        ...baseMessages,
        terms: {
            ...(baseMessages as { terms?: { pageTitle: string } }).terms,
            sections: termsData.sections,
        },
    }
}
