import { Link } from '@tanstack/react-router'
import Image from '@/components/Image'
import { footerQuickLinks } from '@/lib/nav'
import { site } from '@/lib/site'
import { linkProps } from '@/lib/link'
import { MailIcon, SocialGlyph } from '@/components/icons'

export function Footer() {
  return (
    <footer className="mt-auto bg-cream">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 pb-10 pt-16 md:grid-cols-[1.2fr_0.8fr_1fr]">
        {/* brand + contact */}
        <div>
          <Link to="/" className="mb-5 inline-block">
            <Image
              src="/img/logo/logo-red.png"
              alt={site.name}
              width={150}
              height={75}
            />
          </Link>
          <p className="mb-5 leading-relaxed">{site.mission}</p>
          <p className="mb-1 text-sm">لديك سؤال؟ اتصل بنا</p>
          <a
            href={site.whatsapp}
            className="mb-4 block font-heading text-lg font-bold text-primary transition-colors hover:text-gold"
            dir="ltr"
          >
            {site.phoneRaw}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-2 text-sm transition-colors hover:text-gold"
          >
            <MailIcon className="size-4 text-gold" />
            {site.email}
          </a>
        </div>

        {/* quick links */}
        <div>
          <h4 className="mb-5 text-lg">روابط سريعة</h4>
          <ul className="space-y-2.5">
            {footerQuickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  {...linkProps(link.href)}
                  className="text-sm transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* newsletter + socials */}
        <div>
          <h4 className="mb-5 text-lg">آخر الأخبار</h4>
          <p className="mb-4 text-sm leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل إليك المزيد من المعلومات
          </p>
          {/* TODO: wire to a subscribe action (M10/M12) */}
          <form className="mb-6 flex overflow-hidden rounded-lg border border-line-warm bg-white">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="w-full bg-transparent px-4 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-gold"
            >
              إرسال
            </button>
          </form>
          <ul className="flex gap-2.5">
            {site.socials.map((social) => (
              <li key={social.icon}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex size-10 items-center justify-center rounded-full bg-white text-primary shadow-sm transition-colors hover:bg-gold hover:text-white"
                >
                  <SocialGlyph icon={social.icon} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-warm">
        <p className="mx-auto w-full max-w-[1200px] px-4 py-5 text-center text-sm">
          © {new Date().getFullYear()}{' '}
          <span className="font-semibold text-primary">{site.name}</span>. جميع
          الحقوق محفوظة.
        </p>
      </div>
    </footer>
  )
}
