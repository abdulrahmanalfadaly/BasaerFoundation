import { createFileRoute } from '@tanstack/react-router'
import { UnderConstruction } from '@/components/UnderConstruction'

export const Route = createFileRoute('/coming-soon')({
  component: ComingSoonPage,
  head: () => ({
    meta: [
      { title: 'الصفحة قيد التطوير | هيئة بصائر العالمية' },
      {
        property: 'og:title',
        content: 'الصفحة قيد التطوير | هيئة بصائر العالمية',
      },
    ],
  }),
})

function ComingSoonPage() {
  return <UnderConstruction title="الصفحة قيد التطوير" />
}
