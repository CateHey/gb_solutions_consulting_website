import Link from 'next/link'
import { CONTACT, NAV_LINKS } from '@/lib/constants'
import { t } from '@/lib/i18n'

interface FooterProps {
  locale: string
  dict: Record<string, string>
}

export default function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="bg-brand-brown text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Left column: Logo + tagline */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="GB Safety Solutions"
                className="h-12 w-auto brightness-0 invert"
              />
              <span className="text-lg font-bold text-white">
                GB Safety Solutions
              </span>
            </div>
            <p className="text-brand-tan text-sm">
              {t(dict, 'footer.tagline')}
            </p>
          </div>

          {/* Center column: Quick navigation */}
          <div className="flex flex-col items-center gap-4">
            <h3 className="font-heading text-lg font-semibold text-brand-tan">
              {t(dict, 'nav.home')}
            </h3>
            <nav className="flex flex-col items-center gap-3 md:items-start">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="text-sm text-white/80 transition-colors hover:text-white"
                >
                  {t(dict, link.key)}
                </a>
              ))}
            </nav>
          </div>

          {/* Right column: Contact info */}
          <div className="flex flex-col items-center gap-4 md:items-end">
            <h3 className="font-heading text-lg font-semibold text-brand-tan">
              {t(dict, 'contact.section')}
            </h3>
            <div className="flex flex-col items-center gap-3 text-sm text-white/80 md:items-end">
              <a
                href={`tel:${CONTACT.phone}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.phoneDisplay}
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-white"
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {t(dict, 'contact.whatsapp')}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-white/60">
            &copy; {new Date().getFullYear()} GB Safety Solutions. {t(dict, 'footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
