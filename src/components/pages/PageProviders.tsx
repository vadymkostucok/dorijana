import { ReactNode } from 'react'
import { IntlProvider, type Locale, type Messages } from 'use-intl'
import { PageTransition } from '@/components/PageTransition'
import { PathnameProvider } from '@/contexts/pathname-context'

export type PageProps = {
    locale: Locale
    messages: Messages
    pathname: string
    timeZone: string
}

export const PageProviders = ({
    locale,
    messages,
    pathname,
    timeZone,
    children,
}: PageProps & { children: ReactNode }) => (
    <IntlProvider locale={locale} messages={messages} timeZone={timeZone}>
        <PathnameProvider pathname={pathname}>
            <PageTransition>{children}</PageTransition>
        </PathnameProvider>
    </IntlProvider>
)
