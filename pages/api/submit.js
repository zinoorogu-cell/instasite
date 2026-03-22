import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { bizName, bizType, plan, pages, color, contactName, phone, email, notes } = req.body

  if (!bizName || !bizType || !plan || !contactName || !phone || !email) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const planLabels = {
    business: 'Business — ₦80,000/yr',
    ecommerce: 'E-Commerce — ₦120,000/yr',
    enterprise: 'Enterprise — ₦300,000/yr',
    custom: 'Custom — Contact for pricing',
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '465'),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const waPhone = phone.replace(/\D/g, '').replace(/^0/, '234')

  const ownerHtml = `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
  <div style="background:#185FA5;padding:24px 32px;">
    <h1 style="color:#fff;margin:0;font-size:20px;">New Website Request</h1>
    <p style="color:#B5D4F4;margin:4px 0 0;font-size:13px;">InstaSite by OGR</p>
  </div>
  <div style="padding:32px;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;width:40%;">Business Name</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;font-weight:600;">${bizName}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Business Type</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;">${bizType}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Package</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;font-weight:600;color:#185FA5;">${planLabels[plan] || plan}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Pages Needed</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;">${pages || 'Not specified'}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Brand Color</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;">${color || 'Not specified'}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Contact Name</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;">${contactName}</td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Phone / WhatsApp</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;"><a href="https://wa.me/${waPhone}" style="color:#185FA5;">${phone}</a></td></tr>
      <tr><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;">Email</td><td style="padding:10px 0;border-bottom:1px solid #f3f4f6;"><a href="mailto:${email}" style="color:#185FA5;">${email}</a></td></tr>
      <tr><td style="padding:10px 0;color:#6b7280;vertical-align:top;">Notes</td><td style="padding:10px 0;">${notes || '—'}</td></tr>
    </table>
    <div style="margin-top:24px;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:8px;padding:16px;">
      <p style="margin:0;font-size:13px;color:#166534;font-weight:600;">Next step: Build the demo within 24 hours, review it, then share the link with the client.</p>
    </div>
    <a href="https://wa.me/${waPhone}" style="display:inline-block;margin-top:16px;background:#25D366;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-size:13px;font-weight:600;">Message on WhatsApp</a>
  </div>
</div>`

  const clientHtml = `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
  <div style="background:#185FA5;padding:24px 32px;">
    <h1 style="color:#fff;margin:0;font-size:20px;">We got your request!</h1>
    <p style="color:#B5D4F4;margin:4px 0 0;font-size:13px;">InstaSite by OGR</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:15px;">Hi ${contactName},</p>
    <p style="color:#6b7280;font-size:14px;line-height:1.7;">Thank you for choosing InstaSite! We have received your request for <strong>${bizName}</strong> and our team is already getting to work.</p>
    <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:16px 20px;margin:20px 0;">
      <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#1e40af;">What happens next:</p>
      <ol style="margin:0;padding-left:18px;font-size:13px;color:#1e3a8a;line-height:2.2;">
        <li>We build your live website demo within <strong>24 hours</strong></li>
        <li>We send you the preview link via WhatsApp and email</li>
        <li>You review and request changes if needed (free)</li>
        <li>Once you approve, we send your Paystack payment link</li>
        <li>After payment — your site is live with your domain!</li>
      </ol>
    </div>
    <p style="color:#6b7280;font-size:14px;">Package selected: <strong style="color:#185FA5;">${planLabels[plan] || plan}</strong></p>
    <p style="color:#6b7280;font-size:14px;margin-bottom:8px;">Have questions? WhatsApp us anytime:</p>
    <a href="https://wa.me/2348000000000" style="display:inline-block;background:#25D366;color:#fff;text-decoration:none;padding:10px 20px;border-radius:8px;font-size:13px;font-weight:600;">Chat on WhatsApp</a>
    <p style="color:#9ca3af;font-size:12px;margin-top:32px;border-top:1px solid #f3f4f6;padding-top:16px;">InstaSite by OGR &nbsp;·&nbsp; hello@instasiteogr.com.ng</p>
  </div>
</div>`

  try {
    await transporter.sendMail({
      from: `"InstaSite OGR" <${process.env.SMTP_USER}>`,
      to: process.env.OWNER_EMAIL,
      subject: `New request: ${bizName} (${planLabels[plan] || plan})`,
      html: ownerHtml,
    })

    await transporter.sendMail({
      from: `"InstaSite by OGR" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Request received, ${contactName}! Your demo is on the way`,
      html: clientHtml,
    })

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('Email error:', err)
    return res.status(500).json({ error: 'Failed to send email' })
  }
}
