import { useRouter } from '@tanstack/react-router'

export function BackButton() {
  const router = useRouter()
  return (
    <button
      type="button"
      onClick={() => router.history.back()}
      className="rounded-md bg-gold px-8 py-3 font-heading font-semibold text-white transition-colors hover:bg-primary"
    >
      العودة
    </button>
  )
}
