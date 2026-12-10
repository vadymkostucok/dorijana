'use client'
import { usePathname } from 'next/navigation'
import { PageTransition } from '@/components/PageTransition'
import { PathnameProvider } from '@/contexts/pathname-context'

export default function Template({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const pathname = usePathname()

    return (
        <PathnameProvider pathname={pathname}>
            <PageTransition>{children}</PageTransition>
        </PathnameProvider>
    )
}
