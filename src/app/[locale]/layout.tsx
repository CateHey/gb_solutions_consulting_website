import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import type { Locale } from '@/types'
import { getDictionary, t } from '@/lib/i18n'
import { LOCALES } from '@/lib/constants'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return {
    title: t(dict, 'meta.title'),
    description: t(dict, 'meta.description'),
    alternates: {
      languages: {
        es: '/es/',
        en: '/en/',
      },
    },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return (
    <html lang={locale} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="alternate" hrefLang="es" href="/es/" />
        <link rel="alternate" hrefLang="en" href="/en/" />
        <link rel="alternate" hrefLang="x-default" href="/es/" />
      </head>
      <body className="font-body antialiased">
        <Header locale={locale} dict={dict} />
        <main>{children}</main>
        <Footer locale={locale} dict={dict} />
        <WhatsAppButton />
      </body>
    </html>
  )
}
