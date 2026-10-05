import { createServerFn } from '@tanstack/react-start'

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const sendContactMessage = createServerFn({ method: 'POST' })
  .validator((data: unknown) => {
    if (!(data instanceof FormData)) {
      throw new Error('sendContactMessage expects FormData')
    }
    return data
  })
  .handler(async ({ data: formData }): Promise<ContactFormState> => {
    // honeypot — bots fill every field; humans never see this one
    if (formData.get('website')) {
      return { status: 'success', message: 'تم إرسال رسالتك بنجاح.' }
    }

    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !message || !EMAIL_RE.test(email)) {
      return {
        status: 'error',
        message: 'يرجى تعبئة الاسم والبريد الإلكتروني والرسالة بشكل صحيح.',
      }
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.CONTACT_TO_EMAIL
    if (!apiKey || !to) {
      return {
        status: 'error',
        message:
          'خدمة الإرسال غير مفعّلة حالياً — راسلنا مباشرة عبر البريد الإلكتروني أو واتساب.',
      }
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev',
        to: [to],
        reply_to: email,
        subject: subject || `رسالة جديدة من ${name}`,
        text: `الاسم: ${name}\nالبريد: ${email}\nالموضوع: ${subject}\n\n${message}`,
      }),
    })

    if (!res.ok) {
      return {
        status: 'error',
        message: 'تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلنا عبر واتساب.',
      }
    }

    return {
      status: 'success',
      message: 'تم إرسال رسالتك بنجاح. سنعود إليك قريباً.',
    }
  })
