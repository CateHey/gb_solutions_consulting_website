'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { NAV_LINKS } from '@/lib/constants'
import { t } from '@/lib/i18n'
import MobileMenu from './MobileMenu'

interface HeaderProps {
  locale: string
  dict: Record<string, string>
}

export default function Header({ locale, dict }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    []
  )

  const switchLocale = locale === 'es' ? '/en/' : '/es/'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-3"
            >
              <img
                src="/images/logo.png"
                alt="GB Safety Solutions"
                className={`h-12 w-auto transition-all duration-300 ${
                  scrolled ? '' : 'brightness-0 invert'
                }`}
              />
              <span
                className={`hidden text-lg font-bold sm:block transition-colors duration-300 ${
                  scrolled ? 'text-brand-brown' : 'text-white'
                }`}
              >
                GB Safety Solutions
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium transition-colors duration-300 hover:opacity-80 ${
                    scrolled ? 'text-brand-coffee' : 'text-white'
                  }`}
                >
                  {t(dict, link.key)}
                </a>
              ))}
            </nav>

            {/* Right side: Language switcher + CTA */}
            <div className="flex items-center gap-4">
              <Link
                href={switchLocale}
                className={`text-sm font-semibold transition-colors duration-300 hover:opacity-80 ${
                  scrolled ? 'text-brand-coffee' : 'text-white'
                }`}
              >
                {t(dict, 'lang.switch')}
              </Link>

              <a
                href="#contacto"
                onClick={(e) => handleNavClick(e, '#contacto')}
                className="hidden rounded-full bg-brand-brown px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-coffee lg:block"
              >
                {t(dict, 'nav.cta')}
              </a>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className={`lg:hidden transition-colors duration-300 ${
                  scrolled ? 'text-brand-coffee' : 'text-white'
                }`}
                aria-label="Abrir menu de navegacion"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        dict={dict}
      />
    </>
  )
}
