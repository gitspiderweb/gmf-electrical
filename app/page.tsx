import Link from 'next/link'

export default function Home() {
    return (
        <div>
            {/* Hero Banner */}
            <section
                className="relative w-full h-[480px] flex items-center justify-center bg-gray-900 overflow-hidden"
            >
                {/* Placeholder image — replace src with real photo */}
                <img
                    src="https://images.unsplash.com/photo-1509390144018-eeaf65052242?q=80&w=1674&auto=format&fit=crop"
                    alt="GMF Electrical hero banner"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="relative z-10 text-center px-6 space-y-5 max-w-2xl">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                        GMF Electrical <br />
                        <span className="text-yellow-400">Supply and Services</span>
                    </h1>
                    <p className="text-gray-300 text-base sm:text-lg">
                        Your trusted partner for quality electrical solutions in Cebu.
                        Serving residential, commercial, and industrial clients.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 pt-2">
                        <Link href="/inquiry" className="bg-yellow-500 text-gray-900 px-6 py-2.5 rounded-lg font-bold hover:bg-yellow-400 transition">
                            Send an Inquiry
                        </Link>
                        <Link href="/quote" className="border-2 border-yellow-400 text-yellow-400 px-6 py-2.5 rounded-lg font-bold hover:bg-yellow-500 hover:text-gray-900 transition">
                            Get a Quote
                        </Link>
                    </div>
                </div>
            </section>

            {/* Page content */}
            <div className="max-w-6xl mx-auto px-8 py-20 space-y-20">

                {/* About Teaser */}
                <section className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">Who We Are</h2>
                    <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
                        Founded in Cebu by Engr. Gerald M. Flores, GMF Electrical is built on a commitment to quality,
                        integrity, and technical excellence serving residential, commercial, and industrial clients.
                    </p>
                    <div className="pt-2">
                        <Link href="/about" className="inline-block bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 font-semibold hover:bg-gray-800 hover:text-white transition">
                            Learn More
                        </Link>
                    </div>
                </section>

                <hr className="border-t border-gray-200" />

                {/* Products Teaser */}
                <section className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">What We Supply</h2>
                    <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
                        We carry a wide range of electrical products including PLC, HMI, VFD / Soft Starters,
                        Circuit Breakers, Transformers, and Panel Boards for industrial and commercial use.
                    </p>
                    <div className="pt-2">
                        <Link href="/products" className="inline-block bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 font-semibold hover:bg-gray-800 hover:text-white transition">
                            View Products
                        </Link>
                    </div>
                </section>

                <hr className="border-t border-gray-200" />

                {/* Services Teaser */}
                <section className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">What We Do</h2>
                    <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
                        From transformer repair and motor rewinding to full automation systems and technical
                        diagnostics — our expert team handles every project with precision and care.
                    </p>
                    <div className="pt-2">
                        <Link href="/services" className="inline-block bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 font-semibold hover:bg-gray-800 hover:text-white transition">
                            View Services
                        </Link>
                    </div>
                </section>

                <hr className="border-t border-gray-200" />

                {/* Team Teaser */}
                <section className="text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">The People Behind GMF</h2>
                    <p className="text-gray-600 text-base leading-relaxed max-w-3xl mx-auto">
                        Our team of licensed engineers and skilled technicians brings years of hands-on
                        electrical expertise to every project we take on.
                    </p>
                    <div className="pt-2">
                        <Link href="/team" className="inline-block bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 font-semibold hover:bg-gray-800 hover:text-white transition">
                            Meet the Team
                        </Link>
                    </div>
                </section>

                <hr className="border-t border-gray-200" />

                {/* CTA */}
                <section className="bg-yellow-50 border border-yellow-300 rounded-xl p-12 text-center space-y-4">
                    <h2 className="text-3xl font-bold text-gray-800">Ready to start your project?</h2>
                    <p className="text-gray-600 text-base">Contact us today and our team will be happy to assist you.</p>
                    <div className="pt-2">
                        <Link href="/contact" className="inline-block bg-white border-2 border-gray-800 text-gray-800 px-8 py-3 font-semibold hover:bg-gray-800 hover:text-white transition">
                            Contact Us
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    )
}
