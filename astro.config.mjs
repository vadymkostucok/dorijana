import { defineConfig, fontProviders } from 'astro/config'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'
import tailwindcss from '@tailwindcss/vite'

const variableFont = {
    provider: fontProviders.google(),
    weights: ['100 900'],
    styles: ['normal'],
    subsets: ['latin'],
}

export default defineConfig({
    output: 'server',
    adapter: vercel({ imageService: true }),
    integrations: [react()],
    fonts: [
        {
            ...variableFont,
            name: 'Gantari',
            cssVariable: '--font-gantari-sans-face',
        },
        {
            ...variableFont,
            name: 'Geist',
            cssVariable: '--font-geist-sans-face',
        },
        {
            ...variableFont,
            name: 'Geist Mono',
            cssVariable: '--font-geist-mono-face',
            fallbacks: ['monospace'],
        },
    ],
    vite: {
        ssr: {
            noExternal: ['lottie-react'],
        },
        plugins: [tailwindcss()],
    },
})
