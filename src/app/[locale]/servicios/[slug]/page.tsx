import type { Metadata } from 'next'
import Link from 'next/link'
import type { Locale } from '@/types'
import { getDictionary, t } from '@/lib/i18n'
import { SERVICES } from '@/lib/services-data'
import { LOCALES, CONTACT } from '@/lib/constants'
import Button from '@/components/ui/Button'
import SectionHeading from '@/components/ui/SectionHeading'
import ServicePageClient from './ServicePageClient'

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = []
  for (const locale of LOCALES) {
    for (const service of SERVICES) {
      params.push({ locale, slug: service.slug })
    }
  }
  return params
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}): Promise<Metadata> {
  const { locale, slug } = await params
  const dict = await getDictionary(locale as Locale)
  const service = SERVICES.find((s) => s.slug === slug)

  if (!service) return { title: 'Service Not Found' }

  return {
    title: `${t(dict, service.titleKey)} | GB Safety Solutions`,
    description: t(dict, service.fullDescKey),
  }
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  const dict = await getDictionary(locale as Locale)
  const service = SERVICES.find((s) => s.slug === slug)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Service not found</p>
      </div>
    )
  }

  const title = t(dict, service.titleKey)
  const fullDesc = t(dict, service.fullDescKey)
  const includes = service.includesKeys.map((key) => t(dict, key))
  const valueAdded = service.valueAddedKey ? t(dict, service.valueAddedKey) : null

  const otherServices = SERVICES.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="bg-brand-brown pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <Link href={`/${locale}/`} className="hover:text-white transition-colors">
              {t(dict, 'breadcrumb.home')}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/#servicios`} className="hover:text-white transition-colors">
              {t(dict, 'breadcrumb.services')}
            </Link>
            <span>/</span>
            <span className="text-white">{title}</span>
          </nav>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-lg text-white/80 max-w-3xl">
            {fullDesc}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ServicePageClient
                includesTitle={t(dict, 'services.includes')}
                includes={includes}
                valueAdded={valueAdded}
                valueAddedTitle={t(dict, 'services.valueAdded')}
                modalities={t(dict, 'services.modalities')}
              />
            </div>

            <div className="lg:col-span-1">
              <div className="bg-brand-brown rounded-xl p-8 text-white sticky top-28">
                <h3 className="font-heading text-xl font-bold mb-3">
                  {t(dict, 'services.ctaTitle')}
                </h3>
                <p className="text-white/80 text-sm mb-6">
                  {t(dict, 'services.ctaText')}
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  href={CONTACT.whatsappUrl}
                  className="w-full text-center justify-center bg-white text-brand-brown hover:bg-brand-beige border-white"
                >
                  {t(dict, 'services.ctaButton')}
                </Button>
                <div className="mt-6 pt-6 border-t border-white/20">
                  <p className="text-xs text-white/60 uppercase tracking-wider mb-2">
                    {t(dict, 'services.modalities')}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Presencial', 'Virtual', 'Híbrido'].map((mod) => (
                      <span
                        key={mod}
                        className="px-3 py-1 rounded-full bg-white/10 text-white text-xs"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-beige">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeading
            title={t(dict, 'services.section')}
            subtitle={t(dict, 'services.subtitle')}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/${locale}/servicios/${s.slug}/`}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="font-heading text-lg font-semibold text-brand-brown mb-2">
                  {t(dict, s.titleKey)}
                </h3>
                <p className="text-sm text-gray-600">
                  {t(dict, s.shortDescKey)}
                </p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="primary" size="md" href={`/${locale}/#servicios`}>
              {t(dict, 'services.back')}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
