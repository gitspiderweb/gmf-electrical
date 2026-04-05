import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'

export const metadata: Metadata = {
    title: 'GMF Electrical Supply and Services',
    description: 'Your trusted partner for quality electrical solutions in Cebu.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-white text-gray-800 font-sans">
                <Header />

                <main className="overflow-hidden">
                    {children}
                </main>

                <footer className="text-center text-sm text-gray-400 py-6 border-t mt-10">
                    GMF Electrical Supply and Services © {new Date().getFullYear()}. All rights reserved.
                </footer>
            </body>
        </html>
    )
}
