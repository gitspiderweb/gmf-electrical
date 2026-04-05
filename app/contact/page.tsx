export default function ContactPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Contact Us</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    We&apos;d love to hear from you. Reach out through any of the channels below.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="border rounded-xl p-5 space-y-1">
                    <p className="text-xs font-semibold text-yellow-500 uppercase tracking-wide">Phone</p>
                    <p className="text-gray-700">[Insert phone numbers here]</p>
                </div>
                <div className="border rounded-xl p-5 space-y-1">
                    <p className="text-xs font-semibold text-yellow-500 uppercase tracking-wide">Email</p>
                    <p className="text-gray-700">[Insert email address here]</p>
                </div>
                <div className="border rounded-xl p-5 space-y-1">
                    <p className="text-xs font-semibold text-yellow-500 uppercase tracking-wide">Address</p>
                    <p className="text-gray-700">[Insert address in Cebu here]</p>
                </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center space-y-3">
                <p className="text-gray-700 font-medium">Prefer to send a message online?</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <a href="/inquiry" className="bg-yellow-500 text-gray-900 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-600 transition">
                        Send an Inquiry
                    </a>
                    <a href="/quote" className="border-2 border-yellow-500 text-gray-900 px-6 py-2 rounded-lg text-sm font-semibold hover:bg-yellow-500 transition">
                        Request a Quote
                    </a>
                </div>
            </div>
        </div>
    )
}
