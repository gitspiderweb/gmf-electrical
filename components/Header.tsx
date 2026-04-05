'use client'

import { useEffect, useState } from 'react'

export default function Header() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 flex items-center justify-between flex-wrap gap-4 ${scrolled ? 'bg-white shadow-sm text-gray-800' : 'bg-transparent text-white'
                }`}
        >
            <a
                href="/"
                className={`text-xl font-bold tracking-wide transition-colors duration-300 ${scrolled ? 'text-yellow-500' : 'text-yellow-400'}`}
            >
                GMF Electrical
            </a>
            <nav className="flex flex-wrap gap-5 text-sm font-semibold items-center">
                <a href="/" className="hover:text-yellow-500 transition">Home</a>
                <a href="/about" className="hover:text-yellow-500 transition">About</a>
                <a href="/products" className="hover:text-yellow-500 transition">Products</a>
                <a href="/services" className="hover:text-yellow-500 transition">Services</a>
                <a href="/team" className="hover:text-yellow-500 transition">Team</a>
                <a href="/contact" className="hover:text-yellow-500 transition">Contact</a>
                <a href="/inquiry" className="hover:text-yellow-500 transition">Inquiry</a>
                <a href="/quote" className="bg-yellow-500 text-gray-900 px-4 py-1.5 rounded-lg hover:bg-yellow-400 transition font-bold">
                    Get a Quote
                </a>
            </nav>
        </header>
    )
}
