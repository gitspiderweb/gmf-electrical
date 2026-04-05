const services = [
    {
        title: 'Transformer Repair',
        desc: 'Professional repair and maintenance of distribution and power transformers to restore full operating capacity.',
    },
    {
        title: 'Testing and Commissioning',
        desc: 'Comprehensive testing and commissioning services to ensure safe and reliable operation of electrical systems.',
    },
    {
        title: 'Motor Rewinding',
        desc: 'Expert rewinding of electric motors to restore performance and extend service life.',
    },
    {
        title: 'Automation Systems',
        desc: 'Design, installation, and integration of industrial automation systems using PLC, HMI, and VFD technologies.',
    },
    {
        title: 'Technical Diagnostics',
        desc: 'Systematic evaluation and troubleshooting of electrical faults for fast and accurate resolution.',
    },
]

export default function ServicesPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Services</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    Our expert team delivers a full range of electrical services with quality and precision.
                </p>
            </div>

            <div className="space-y-4">
                {services.map((s, i) => (
                    <div key={s.title} className="border rounded-xl p-5 flex gap-4 items-start">
                        <span className="bg-yellow-500 text-gray-900 text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                            {i + 1}
                        </span>
                        <div>
                            <h2 className="font-bold text-gray-800">{s.title}</h2>
                            <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-6 text-center space-y-2">
                <p className="text-gray-700 font-medium">Need a service? Get a detailed quote today.</p>
                <a href="/quote" className="inline-block bg-yellow-500 text-gray-900 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-400 transition">
                    Request a Quote
                </a>
            </div>
        </div>
    )
}
