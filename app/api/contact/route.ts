import nodemailer from 'nodemailer'

export const runtime = 'nodejs'

// Per-instance limit: one message per IP every 30s. shortcut: resets on restart / not shared across serverless instances, use a store if abused.
const last = new Map<string, number>()

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: Request) {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return Response.json({ ok: false, error: 'Email is not configured' }, { status: 500 })

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local'
  const now = Date.now()
  if (now - (last.get(ip) ?? 0) < 30_000) return Response.json({ ok: false, error: 'Please wait a moment' }, { status: 429 })

  const body = await req.json().catch(() => ({}))
  const name = clean(body.name, 100)
  const email = clean(body.email, 200)
  const subject = clean(body.subject, 200)
  const message = clean(body.message, 5000)
  if (body.website) return Response.json({ ok: true }) // honeypot: bots fill hidden fields
  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: 'Invalid input' }, { status: 400 })
  }

  try {
    const transport = nodemailer.createTransport({ service: 'gmail', auth: { user, pass } })
    await transport.sendMail({
      from: `"Portfolio contact" <${user}>`,
      to: process.env.CONTACT_TO || user,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject: `[Portfolio] ${subject.replace(/[\r\n]/g, ' ')}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    })
    last.set(ip, now)
    return Response.json({ ok: true })
  } catch {
    return Response.json({ ok: false, error: 'Could not send' }, { status: 502 })
  }
}
