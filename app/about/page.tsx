const goals = [
    'Deliver outstanding customer service',
    'Foster continuous technical improvement',
    'Build long-term partnerships with our clients',
]

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-10">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">About Us</h1>
                <p className="text-gray-500 mt-1 text-sm">Learn more about GMF Electrical Supply and Services</p>
            </div>

            {/* Background */}
            <section className="space-y-3">
                <h2 className="text-xl font-bold text-gray-800">Company Background</h2>
                <p className="text-gray-600 leading-relaxed">
                    GMF Electrical Supply and Services was founded to address the growing demand for dependable
                    electrical solutions in Cebu and the Visayas region. With years of industry experience,
                    we pride ourselves on technical expertise and customer satisfaction across residential,
                    commercial, and industrial sectors.
                </p>
            </section>

            {/* Mission / Vision */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border rounded-xl p-6 space-y-2">
                    <h3 className="font-bold text-yellow-500 text-lg">Mission</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        To provide high-quality electrical products and services that empower our clients
                        to achieve safety, efficiency, and innovation.
                    </p>
                </div>
                <div className="border rounded-xl p-6 space-y-2">
                    <h3 className="font-bold text-yellow-500 text-lg">Vision</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        To be the leading electrical solutions provider in the region, recognized for
                        integrity, reliability, and excellence.
                    </p>
                </div>
            </section>

            {/* Goals */}
            <section className="space-y-3">
                <h2 className="text-xl font-bold text-gray-800">Company Goals</h2>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {goals.map((g) => <li key={g}>{g}</li>)}
                </ul>
            </section>

            {/* Founder */}
            <section className="bg-yellow-50 border border-yellow-300 rounded-xl p-6 space-y-1">
                <h2 className="text-xl font-bold text-gray-800">Founder</h2>
                <p className="text-yellow-600 font-semibold text-lg">Engr. Gerald M. Flores</p>
                <p className="text-gray-500 text-sm">
                    Founder and driving force behind GMF Electrical Supply and Services.
                </p>
            </section>
        </div>
    )
}
