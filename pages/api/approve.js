import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { ref, decision, feedback, client, name, pkg, action } = req.body

  // Support both calling conventions (from demo.js and legacy)
  const isApproval = decision === 'approve' || action === 'approve'
  const clientName = name || ref || 'Client'
  const notes = feedback || ''

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const subject = isApproval
    ? `✅ DEMO APPROVED — ${clientName} — Send payment link now!`
    : `🔄 Revision requested — ${clientName}`

  const html = isApproval ? `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#16a34a;padding:24px;border-radius:8px 8px 0 0;">
        <h1 style="color:white;margin:0;font-size:20px;">✅ Demo Approved!</h1>
        <p style="color:#bbf7d0;margin:6px 0 0;font-size:14px;">Action required: Send Paystack payment link to client</p>
      </div>
      <div style="background:#f9fafb;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
        <p style="color:#111;font-size:15px;"><strong>${clientName}</strong> has approved their demo and is ready to pay.</p>
        ${pkg ? `<p style="color:#4b5563;font-size:14px;">Package: <strong>${pkg}</strong></p>` : ''}
        ${notes ? `<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:16px;margin:16px 0;"><p style="margin:0;color:#166534;font-size:13px;"><strong>Client notes:</strong><br>${notes}</p></div>` : ''}
        <div style="background:#fef9c3;border:1px solid #fde047;border-radius:8px;padding:16px;margin:16px 0;">
          <p style="margin:0;color:#713f12;font-size:14px;font-weight:600;">👉 Next step: Generate a Paystack payment link and send it via WhatsApp now.</p>
        </div>
        <p style="color:#6b7280;font-size:12px;">Approved at: ${new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })} (Lagos time)</p>
      </div>
    </div>
  ` : `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
      <div style="background:#d97706;padding:24px;border-radius:8px 8px 0 0;">
        <h1 style="color:white;margin:0;font-size:20px;">🔄 Revision Requested</h1>
        <p style="color:#fde68a;margin:6px 0 0;font-size:14px;">${clientName} wants some changes made</p>
      </div>
      <div style="background:#f9fafb;padding:24px;border:1px solid #e5e7eb;border-top:none;border-radius:0 0 8px 8px;">
        <p style="color:#111;font-size:15px;"><strong>Client:</strong> ${clientName}</p>
        ${pkg ? `<p style="color:#4b5563;font-size:14px;"><strong>Package:</strong> ${pkg}</p>` : ''}
        <div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:16px;margin:16px 0;">
          <p style="margin:0 0 8px;color:#9a3412;font-size:13px;font-weight:600;">Requested changes:</p>
          <p style="margin:0;color:#7c2d12;font-size:14px;line-height:1.6;">${notes || 'No details provided.'}</p>
        </div>
        <p style="color:#6b7280;font-size:12px;">Requested at: ${new Date().toLocaleString('en-NG', { timeZone: 'Africa/Lagos' })} (Lagos time)</p>
      </div>
    </div>
  `

  try {
    await transporter.sendMail({
      from: `"InstaSite OGR" <${process.env.SMTP_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject,
      html,
    })
    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Email error:', err)
    return res.status(500).json({ error: 'Email failed' })
  }
}
