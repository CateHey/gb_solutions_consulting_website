import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'
import Card from '@/components/ui/Card'
import { SERVICES } from '@/lib/services-data'

type ServicesProps = {
  dict: Record<string, string>
  locale: string
}

export default function Services({ dict, locale }: ServicesProps) {
  return (
    <section id="servicios" className="relative bg-gradient-to-b from-brand-beige to-brand-cream py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title={dict['services.section']}
          subtitle={dict['services.subtitle']}
          className="mb-16"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.slug} delay={index * 0.08}>
              <Card
                title={dict[service.titleKey] ?? service.titleKey}
                description={dict[service.shortDescKey] ?? service.shortDescKey}
                icon={service.icon}
                href={`/${locale}/servicios/${service.slug}/`}
                viewMoreText={dict['services.viewMore'] ?? 'Ver más'}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
