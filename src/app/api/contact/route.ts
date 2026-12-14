import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendEmail, buildLeadNotificationEmail } from '@/lib/email'

type Field = [key: string, adminLabel: string, emailLabel: string]

// Per form type: the Lead.source value, notification wording, and the extra
// fields that go into the lead's message (admin) and the email.
const LEAD_TYPES = {
  message: {
    source: 'website',
    subject: '💬 Новое сообщение',
    heading: '💬 Сообщение с сайта',
    fields: [] as Field[],
  },
  testdrive: {
    source: 'testdrive',
    subject: '🚗 Новый тест-драйв',
    heading: '🚗 Запись на тест-драйв',
    fields: [['date', 'Date', 'Дата'], ['time', 'Time', 'Время']] as Field[],
  },
  financing: {
    source: 'financing',
    subject: '💳 Заявка на финансирование',
    heading: '💳 Заявка на финансирование',
    fields: [
      ['province', 'Province', 'Провинция'],
      ['income', 'Annual income', 'Годовой доход'],
      ['employment', 'Employment', 'Занятость'],
      ['downPayment', 'Down payment', 'Первый взнос'],
    ] as Field[],
  },
  carrequest: {
    source: 'car-request',
    subject: '🔎 Клиент ищет машину',
    heading: '🔎 Клиент ищет машину',
    fields: [['category', 'Looking in', 'Раздел']] as Field[],
  },
  tradein: {
    source: 'tradein',
    subject: '🔄 Заявка на trade-in',
    heading: '🔄 Заявка на trade-in',
    fields: [
      ['tradeVehicle', 'Trade-in vehicle', 'Машина клиента'],
      ['mileage', 'Mileage (km)', 'Пробег (км)'],
      ['condition', 'Condition', 'Состояние'],
      ['accidents', 'Accidents / damage', 'ДТП / повреждения'],
      ['estimate', 'Estimate shown on site', 'Оценка на сайте'],
    ] as Field[],
  },
}

const text = (value: unknown) => (typeof value === 'string' ? value.trim().slice(0, 2000) : '')

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const type = LEAD_TYPES[(Object.hasOwn(LEAD_TYPES, body.type) ? body.type : 'message') as keyof typeof LEAD_TYPES]
    const name = text(body.name)
    const phone = text(body.phone)
    const email = text(body.email)
    const vehicle = text(body.vehicle)
    const message = text(body.message)

    // ── Validation ────────────────────────────────────────────────────────────
    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }
    if (!phone && !email) {
      return NextResponse.json({ error: 'Phone or email is required' }, { status: 400 })
    }

    const details = type.fields
      .map(([key, adminLabel, emailLabel]) => ({ adminLabel, emailLabel, value: text(body[key]) }))
      .filter(({ value }) => value)

    // ── Save to database ──────────────────────────────────────────────────────
    const messageParts = [
      ...(type.source === 'testdrive' && vehicle ? [`Vehicle: ${vehicle}`] : []),
      ...details.map(({ adminLabel, value }) => `${adminLabel}: ${value}`),
      ...(message ? [message] : []),
    ]
    const lead = await prisma.lead.create({
      data: {
        name,
        phone: phone || null,
        email: email || null,
        message: messageParts.join(' | ') || null,
        source: type.source,
        vehicleInterest: vehicle || null,
        status: 'new',
      },
    })

    // ── Send email notification (non-blocking) ────────────────────────────────
    const notifyEmail = process.env.NOTIFICATION_EMAIL || process.env.GMAIL_USER

    if (notifyEmail) {
      const html = buildLeadNotificationEmail({
        heading: type.heading,
        rows: [
          ['Имя', name],
          ['Телефон', phone || '—'],
          ['Email', email || '—'],
          ['Автомобиль', vehicle],
          ...details.map(({ emailLabel, value }): [string, string] => [emailLabel, value]),
          ['Сообщение', message],
        ],
      })

      // Fire-and-forget — don't fail the request if email fails
      sendEmail({ to: notifyEmail, subject: `${type.subject}: ${name}`, html }).catch((err) => {
        console.error(`[contact] Email for lead ${lead.id} failed:`, err.code, err.message)
      })
    }

    return NextResponse.json({ success: true, leadId: lead.id }, { status: 201 })
  } catch (err) {
    console.error('[contact] Error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
