'use client'

import { createContext, ReactNode, useContext } from 'react'

const PathnameContext = createContext('/')

export const PathnameProvider = ({
    pathname,
    children,
}: {
    pathname: string
    children: ReactNode
}) => {
    return (
        <PathnameContext.Provider value={pathname}>
            {children}
        </PathnameContext.Provider>
    )
}

export const useFullPathname = () => useContext(PathnameContext)
