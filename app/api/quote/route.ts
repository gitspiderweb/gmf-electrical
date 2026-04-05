import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/sendEmail'

export async function POST(req: NextRequest) {
    const { name, email, phone, projectType, description } = await req.json()

    if (!name || !email || !description) {
        return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    await sendEmail({
        subject: `Quote Request from ${name}`,
        html: `
      <h2>New Quote Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
      <p><strong>Project Type:</strong> ${projectType || 'N/A'}</p>
      <p><strong>Description:</strong><br/>${description}</p>
    `,
    })

    return NextResponse.json({ success: true })
}
