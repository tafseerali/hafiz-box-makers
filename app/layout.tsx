import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'
import WhatsAppFloat from '@/components/WhatsAppFloat'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
    title: {
        default: 'Hafiz Box Makers | Premium Packaging & Printing Pakistan',
        template: '%s | Hafiz Box Makers'
    },
    description: 'Expert manufacturers of luxury rigid boxes, offset printing, flex banners, and custom wedding cards. Serving Lahore and all of Pakistan since 1995.',
    keywords: ['packaging pakistan', 'rigid boxes lahore', 'flex printing lahore', 'wedding cards pakistan', 'custom boxes', 'printing services'],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
            <body className="flex flex-col min-h-screen">
                <LanguageProvider>
                    {children}
                    <WhatsAppFloat />
                </LanguageProvider>
            </body>
        </html>
    )
}
