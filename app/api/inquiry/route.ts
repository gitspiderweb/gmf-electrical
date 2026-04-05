import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/sendEmail'

export async function POST(req: NextRequest) {
    const { name, email, phone, message } = await req.json()

    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    await sendEmail({
        subject: `New Inquiry from ${name}`,
        html: `
      <h2>New Inquiry</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
      <p><strong>Message:</strong><br/>${message}</p>
    `,
    })

    return NextResponse.json({ success: true })
}
