'use client'
import { usePathname } from 'next/navigation'
import { HomePage } from '@/components/pages/HomePage'
import { PathnameProvider } from '@/contexts/pathname-context'

export default function Page() {
    const pathname = usePathname()

    return (
        <PathnameProvider pathname={pathname}>
            <HomePage />
        </PathnameProvider>
    )
}
