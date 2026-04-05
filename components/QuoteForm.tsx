'use client'

import { useState } from 'react'

export default function QuoteForm() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', projectType: '', description: '' })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        const res = await fetch('/api/quote', {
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
                <label className="block text-sm font-medium mb-1">Project Type</label>
                <select
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                    <option value="">Select a type...</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Supply">Supply / Materials</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Project Description *</label>
                <textarea
                    name="description"
                    rows={5}
                    required
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe your project or what you need..."
                    className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
            </div>
            <button
                type="submit"
                disabled={status === 'loading'}
                className="bg-yellow-500 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 disabled:opacity-50"
            >
                {status === 'loading' ? 'Sending...' : 'Request Quote'}
            </button>
            {status === 'success' && <p className="text-green-600 text-sm">Your quote request has been sent!</p>}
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
