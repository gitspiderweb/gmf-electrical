import QuoteForm from '@/components/QuoteForm'

export default function QuotePage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Request a Quote</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    Describe your project or requirements and we will send you a detailed quote.
                </p>
            </div>
            <QuoteForm />
        </div>
    )
}
