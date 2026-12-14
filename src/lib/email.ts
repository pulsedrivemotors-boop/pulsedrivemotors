import nodemailer from 'nodemailer'

interface SendEmailOptions {
  to: string
  subject: string
  html: string
}

/**
 * Send through Gmail. Requires GMAIL_USER and GMAIL_APP_PASSWORD env vars.
 * Port 587 (STARTTLS), because the production host blocks outbound 465.
 */
export async function sendEmail({ to, subject, html }: SendEmailOptions): Promise<void> {
  const user = process.env.GMAIL_USER
  // Google displays app passwords in groups of four; the spaces aren't part of it
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')

  if (!user || !pass) {
    console.warn('[email] GMAIL_USER or GMAIL_APP_PASSWORD not set — skipping email')
    return
  }

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    requireTLS: true,
    connectionTimeout: 20000,
    auth: { user, pass },
  })
  await transport.sendMail({ from: { name: 'Pulse Drive Motors', address: user }, to, subject, html })
}

// ─── Email templates ──────────────────────────────────────────────────────────

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Rows with an empty value are left out. Values come from visitors, so they are escaped. */
export function buildLeadNotificationEmail({ heading, rows }: {
  heading: string
  rows: [label: string, value: string][]
}): string {
  const tableRows = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 14px;color:#9ca3af;font-size:13px;white-space:nowrap;border-bottom:1px solid #1f2937;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;color:#f9fafb;font-size:13px;border-bottom:1px solid #1f2937;">${escapeHtml(value)}</td>
      </tr>`
    )
    .join('')

  return `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:560px;margin:32px auto;padding:0 16px;">

    <!-- Header -->
    <div style="background:#111827;border:1px solid rgba(132,204,22,0.3);border-radius:12px 12px 0 0;padding:24px 28px;text-align:center;">
      <div style="display:inline-flex;align-items:center;gap:10px;background:rgba(132,204,22,0.08);border:1px solid rgba(132,204,22,0.25);border-radius:100px;padding:6px 16px;margin-bottom:12px;">
        <svg width="40" height="16" viewBox="0 0 200 60" fill="none">
          <polyline points="0,30 30,30 50,5 65,55 80,10 95,50 110,30 200,30"
            fill="none" stroke="#84cc16" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span style="color:#84cc16;font-size:11px;font-weight:600;letter-spacing:2px;">PULSE DRIVE MOTORS</span>
      </div>
      <h1 style="margin:0;color:#f9fafb;font-size:20px;font-weight:700;">${heading}</h1>
      <p style="margin:6px 0 0;color:#6b7280;font-size:13px;">Новый лид на сайте — требует обработки</p>
    </div>

    <!-- Body -->
    <div style="background:#111827;border-left:1px solid rgba(132,204,22,0.3);border-right:1px solid rgba(132,204,22,0.3);padding:0 28px 24px;">
      <table style="width:100%;border-collapse:collapse;margin-top:16px;background:#0d1117;border-radius:8px;overflow:hidden;">
        ${tableRows}
      </table>
    </div>

    <!-- Footer -->
    <div style="background:#0d1117;border:1px solid rgba(255,255,255,0.06);border-top:none;border-radius:0 0 12px 12px;padding:16px 28px;text-align:center;">
      <a href="${process.env.NEXTAUTH_URL || 'http://localhost:3001'}/admin/leads"
        style="display:inline-block;background:#84cc16;color:#000;font-weight:700;font-size:13px;padding:10px 24px;border-radius:8px;text-decoration:none;">
        Открыть в Админке →
      </a>
      <p style="margin:12px 0 0;color:#4b5563;font-size:11px;">Pulse Drive Motors · pulsedrivemotors.ca</p>
    </div>

  </div>
</body>
</html>`
}
