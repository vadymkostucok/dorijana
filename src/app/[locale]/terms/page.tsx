'use client'
import { usePathname } from 'next/navigation'
import { TermsPage } from '@/components/pages/TermsPage'
import { PathnameProvider } from '@/contexts/pathname-context'

export default function Page() {
    const pathname = usePathname()

    return (
        <PathnameProvider pathname={pathname}>
            <TermsPage />
        </PathnameProvider>
    )
}
