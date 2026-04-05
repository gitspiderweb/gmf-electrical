import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

// TO:   The email address that receives inquiries/quotes (your company email)
const COMPANY_EMAIL = process.env.COMPANY_EMAIL ?? 'info@gmf-electrical.com'

// FROM: Must be a verified sender domain in Resend
const FROM_EMAIL = process.env.FROM_EMAIL ?? 'noreply@gmf-electrical.com'

export async function sendEmail({ subject, html }: { subject: string; html: string }) {
    await resend.emails.send({
        from: FROM_EMAIL,
        to: COMPANY_EMAIL,
        subject,
        html,
    })
}
