import InquiryForm from '@/components/InquiryForm'

export default function InquiryPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-10 space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-yellow-500">Send an Inquiry</h1>
                <p className="text-gray-500 mt-1 text-sm">
                    Fill out the form below and we will get back to you as soon as possible.
                </p>
            </div>
            <InquiryForm />
        </div>
    )
}
