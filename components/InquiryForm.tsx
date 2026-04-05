'use client'

import { useState } from 'react'

export default function InquiryForm() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        const res = await fetch('/api/inquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        })
        setStatus(res.ok ? 'success' : 'error')
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Name *" name="name" value={form.name} onChange={handleChange} required />
            <Field label="Email *" name="email" type="email" value={form.email} onChange={handleChange} required />
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} />
            <div>
                <label className="block text-sm font-medium mb-1">Message *</label>
                <textarea
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
            </div>
            <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-yellow-500 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-600 disabled:opacity-50"
            >
                {status === 'loading' ? 'Sending...' : 'Send Inquiry'}
            </button>
            {status === 'success' && <p className="text-green-600 text-sm">Your inquiry has been sent!</p>}
            {status === 'error' && <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>}
        </form>
    )
}

function Field({
    label, name, value, onChange, type = 'text', required = false,
}: {
    label: string
    name: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    type?: string
    required?: boolean
}) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <input
                type={type}
                name={name}
                required={required}
                value={value}
                onChange={onChange}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
        </div>
    )
}
