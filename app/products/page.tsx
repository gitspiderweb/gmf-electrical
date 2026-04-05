const products = [
    {
        name: 'PLC',
        full: 'Programmable Logic Controllers',
        desc: 'Industrial control systems for automating electromechanical processes.',
    },
    {
        name: 'HMI',
        full: 'Human Machine Interface',
        desc: 'User interfaces that connect operators with control systems and machinery.',
    },
    {
        name: 'VFD / Soft Starter',
        full: 'Variable Frequency Drive / Soft Starter',
        desc: 'Motor control devices for adjusting speed and reducing startup current.',
    },
    {
        name: 'Circuit Breakers',
        full: 'Circuit Breakers',
        desc: 'Protective devices that interrupt fault currents for electrical safety.',
    },
    {
        name: 'Transformers',
        full: 'Transformers',
        desc: 'Equipment for stepping up or stepping down electrical voltage.',
    },
    {
        name: 'Panel Boards',
        full: 'Panel Boards',
        desc: 'Distribution boards for managing and protecting electrical circuits.',
    },
]

export default function ProductsPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Products</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    We supply a wide range of quality electrical products for industrial, commercial, and residential use.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {products.map((p) => (
                    <div key={p.name} className="border rounded-xl p-5 space-y-1">
                        <h2 className="font-bold text-yellow-500">{p.name}</h2>
                        <p className="text-xs text-gray-400">{p.full}</p>
                        <p className="text-sm text-gray-600">{p.desc}</p>
                    </div>
                ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center space-y-2">
                <p className="text-gray-700 font-medium">Looking for a specific product?</p>
                <a href="/inquiry" className="inline-block bg-yellow-500 text-gray-900 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-600 transition">
                    Send an Inquiry
                </a>
            </div>
        </div>
    )
}
