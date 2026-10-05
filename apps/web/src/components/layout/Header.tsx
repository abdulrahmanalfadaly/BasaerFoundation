import { Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { nav } from '@/lib/nav'
import type { NavItem } from '@/lib/nav'
import { site } from '@/lib/site'
import { linkProps } from '@/lib/link'
import { ChevronIcon, MailIcon, PhoneIcon } from '@/components/icons'
import { MobileNav } from '@/components/layout/MobileNav'

function Submenu({ item }: { item: NavItem }) {
  return (
    <ul className="invisible absolute top-full start-0 z-40 min-w-56 rounded-b-xl border-t-2 border-gold bg-white py-3 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      {item.submenu!.map((link) => (
        <li key={link.label}>
          <Link
            {...linkProps(link.href)}
            className="block px-5 py-2 text-sm text-body transition-colors hover:text-gold"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function MegaMenu({ item }: { item: NavItem }) {
  return (
    <div className="invisible absolute inset-x-0 top-full z-40 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <div className="border-t-2 border-gold bg-white">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-8">
          {item.cards ? (
            <ul className="grid grid-cols-2 gap-5 md:grid-cols-5">
              {item.cards.map((card) => (
                <li key={card.label} className="text-center">
                  <Link {...linkProps(card.href)} className="group/card block">
                    <span className="mb-3 block overflow-hidden rounded-lg border border-line">
                      {/* small menu thumbs, sized by the grid */}
                      <img
                        src={card.image}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                      />
                    </span>
                    <span className="font-heading text-sm font-semibold text-ink transition-colors group-hover/card:text-gold">
                      {card.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-wrap gap-10">
              {item.columns!.map((col, i) => (
                <div key={col.title ?? i} className="min-w-44">
                  {col.title && (
                    <h4 className="mb-4 border-b border-line-warm pb-2 text-base text-primary">
                      {col.title}
                    </h4>
                  )}
                  <ul className="columns-1 space-y-2">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          {...linkProps(link.href)}
                          className="text-sm text-body transition-colors hover:text-gold"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {item.promos && (
                <div className="ms-auto flex min-w-64 flex-col gap-4">
                  {item.promos.map((promo) => (
                    <div
                      key={promo.title}
                      className="flex items-center justify-between gap-4 rounded-xl bg-cream p-5"
                    >
                      <h4 className="text-sm leading-6 text-ink">
                        {promo.title}
                      </h4>
                      <Link
                        {...linkProps(promo.href)}
                        className="shrink-0 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gold"
                      >
                        {promo.cta}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {item.cards && item.promos && (
            <div className="mt-6 flex flex-col gap-4 md:flex-row">
              {item.promos.map((promo) => (
                <div
                  key={promo.title}
                  className="flex flex-1 items-center justify-between gap-4 rounded-xl bg-cream p-5"
                >
                  <h4 className="text-sm text-ink">{promo.title}</h4>
                  <Link
                    {...linkProps(promo.href)}
                    className="shrink-0 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gold"
                  >
                    {promo.cta}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function Header() {
  return (
    <>
      {/* top info bar */}
      <div className="bg-primary text-white">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-center gap-6 px-4 py-2 text-sm lg:justify-start">
          <a
            href={site.whatsapp}
            className="flex items-center gap-2 transition-colors hover:text-yellow"
          >
            <PhoneIcon className="size-4" />
            <span dir="ltr">{site.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-2 transition-colors hover:text-yellow md:flex"
          >
            <MailIcon className="size-4" />
            {site.email}
          </a>
        </div>
      </div>

      {/* sticky main bar — positioning context for the mega menus */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-6 px-4">
          <Link to="/" className="shrink-0 py-3">
            <Image
              src="/img/logo/logo-black-1.png"
              alt={site.name}
              width={140}
              height={70}
              priority
            />
          </Link>

          <nav aria-label="التنقل الرئيسي" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) => {
                const hasPanel = item.submenu || item.columns || item.cards
                return (
                  <li
                    key={item.label}
                    className={`group ${item.submenu ? 'relative' : ''}`}
                  >
                    <Link
                      {...linkProps(item.href)}
                      className="flex items-center gap-1.5 px-5 py-7 font-heading text-[15px] font-semibold text-ink transition-colors hover:text-gold"
                    >
                      {item.label}
                      {hasPanel && (
                        <ChevronIcon className="size-2.5 text-body transition-transform duration-200 group-hover:rotate-180" />
                      )}
                    </Link>
                    {item.submenu && <Submenu item={item} />}
                    {(item.columns || item.cards) && <MegaMenu item={item} />}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.whatsapp}
              className="hidden rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold md:block"
            >
              تواصل الآن
            </a>
            <MobileNav />
          </div>
        </div>
      </header>
    </>
  )
}
