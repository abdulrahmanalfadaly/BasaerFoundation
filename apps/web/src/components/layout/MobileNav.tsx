import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import Image from '@/components/Image'
import { nav } from '@/lib/nav'
import { site } from '@/lib/site'
import { linkProps } from '@/lib/link'
import { ChevronIcon, CloseIcon, MenuIcon } from '@/components/icons'

export function MobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label="فتح القائمة"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex size-11 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-gold hover:text-gold"
      >
        <MenuIcon className="size-5" />
      </button>

      {/* overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* drawer — slides in from the end side (left in RTL) */}
      <aside
        aria-hidden={!open}
        className={`fixed inset-y-0 end-0 z-[70] flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-white p-6 shadow-xl transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <Link to="/" onClick={() => setOpen(false)}>
            <Image
              src="/img/logo/logo-black.png"
              alt={site.name}
              width={120}
              height={60}
            />
          </Link>
          <button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={() => setOpen(false)}
            className="flex size-10 items-center justify-center rounded-md border border-line text-ink transition-colors hover:border-gold hover:text-gold"
          >
            <CloseIcon className="size-3" />
          </button>
        </div>

        <div className="mb-6">
          <h3 className="mb-1 text-lg text-primary">{site.name}</h3>
          <p className="text-sm text-body">{site.tagline}</p>
        </div>

        <nav aria-label="قائمة الجوال" className="mb-8 flex-1">
          <ul className="divide-y divide-line">
            {nav.map((item) => {
              const links =
                item.submenu ??
                item.cards?.map(({ label, href }) => ({ label, href })) ??
                item.columns?.flatMap((col) => col.links)
              return (
                <li key={item.label}>
                  {links ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-heading font-semibold text-ink [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronIcon className="size-3 text-body transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <ul className="mb-3 space-y-1 border-s-2 border-gold/40 ps-4">
                        <li>
                          <Link
                            {...linkProps(item.href)}
                            onClick={() => setOpen(false)}
                            className="block py-1.5 text-sm font-semibold text-primary"
                          >
                            الصفحة الرئيسية للقسم
                          </Link>
                        </li>
                        {links.map((link) => (
                          <li key={link.label}>
                            <Link
                              {...linkProps(link.href)}
                              onClick={() => setOpen(false)}
                              className="block py-1.5 text-sm text-body transition-colors hover:text-gold"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      {...linkProps(item.href)}
                      onClick={() => setOpen(false)}
                      className="block py-3 font-heading font-semibold text-ink transition-colors hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        <div>
          <h3 className="mb-3 text-base text-ink">تواصل معنا</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={site.whatsapp}
                className="text-body hover:text-gold"
                dir="ltr"
              >
                {site.phoneRaw}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-body hover:text-gold"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
