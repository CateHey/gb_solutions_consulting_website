'use client'

import { useCallback, useEffect } from 'react'
import Link from 'next/link'
import { X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS } from '@/lib/constants'
import { t } from '@/lib/i18n'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  locale: string
  dict: Record<string, string>
}

export default function MobileMenu({ isOpen, onClose, locale, dict }: MobileMenuProps) {
  const switchLocale = locale === 'es' ? '/en/' : '/es/'

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault()
      onClose()
      // Wait for menu close animation before scrolling
      setTimeout(() => {
        const target = document.querySelector(href)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 300)
    },
    [onClose]
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-50 flex flex-col bg-brand-coffee/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegacion"
          >
            {/* Close button */}
            <div className="flex justify-end p-6">
              <button
                type="button"
                onClick={onClose}
                className="text-white transition-opacity hover:opacity-80"
                aria-label="Cerrar menu"
              >
                <X className="h-8 w-8" />
              </button>
            </div>

            {/* Navigation links */}
            <nav className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.key}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="text-2xl font-medium text-white transition-opacity hover:opacity-80"
                >
                  {t(dict, link.key)}
                </motion.a>
              ))}

              {/* CTA button */}
              <motion.a
                href="#contacto"
                onClick={(e) => handleNavClick(e, '#contacto')}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + NAV_LINKS.length * 0.05 }}
                className="mt-4 rounded-full bg-brand-brown px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-brand-tan hover:text-brand-coffee"
              >
                {t(dict, 'nav.cta')}
              </motion.a>
            </nav>

            {/* Language switcher */}
            <div className="flex justify-center pb-12">
              <Link
                href={switchLocale}
                onClick={onClose}
                className="text-lg font-semibold text-brand-tan transition-opacity hover:opacity-80"
              >
                {t(dict, 'lang.switch')}
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
