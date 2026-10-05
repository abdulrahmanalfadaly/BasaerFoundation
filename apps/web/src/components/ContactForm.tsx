import { useState } from 'react'
import { sendContactMessage } from '@/server/contact'
import type { ContactFormState } from '@/server/contact'

const initialState: ContactFormState = { status: 'idle', message: '' }

const inputClass =
  'w-full rounded-lg border border-line-warm bg-cream/40 px-4 py-3.5 text-sm outline-none transition-colors focus:border-gold focus:bg-white'

/**
 * Was `useActionState` over a Next server action. TanStack server functions
 * are called directly rather than passed to `<form action>`, so the submit is
 * handled here and the pending/result state is held locally.
 */
export function ContactForm() {
  const [state, setState] = useState(initialState)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setPending(true)
    try {
      const result = await sendContactMessage({ data: new FormData(form) })
      setState(result)
      // React clears an uncontrolled form after a successful action; match that
      if (result.status === 'success') form.reset()
    } catch {
      setState({
        status: 'error',
        message: 'تعذّر إرسال الرسالة. حاول مرة أخرى أو راسلنا عبر واتساب.',
      })
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-8 shadow-sm md:p-12"
    >
      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />
      <div className="mb-5 grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            الاسم
          </span>
          <input
            type="text"
            name="name"
            required
            placeholder="اسمك الكريم"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            البريد الإلكتروني
          </span>
          <input
            type="email"
            name="email"
            required
            placeholder="بريدك الإلكتروني"
            className={inputClass}
          />
        </label>
      </div>
      <label className="mb-5 block">
        <span className="mb-2 block text-sm font-semibold text-ink">
          الموضوع
        </span>
        <input
          type="text"
          name="subject"
          placeholder="موضوع الرسالة"
          className={inputClass}
        />
      </label>
      <label className="mb-8 block">
        <span className="mb-2 block text-sm font-semibold text-ink">
          رسالتك
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="اكتب رسالتك هنا..."
          className={inputClass}
        />
      </label>
      <div className="text-center">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-primary px-10 py-4 font-heading font-semibold text-white transition-colors hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
        </button>
        {state.status !== 'idle' && (
          <p
            role="status"
            className={`mt-4 text-sm font-medium ${
              state.status === 'success' ? 'text-primary' : 'text-gold'
            }`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  )
}
