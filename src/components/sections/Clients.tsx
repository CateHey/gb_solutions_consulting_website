'use client'

import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

type ClientsProps = {
  dict: Record<string, string>
  locale: string
}

const CLIENT_LOGOS = [
  { src: '/images/clients/ferreyros.png', alt: 'Ferreyros' },
  { src: '/images/clients/konecranes.png', alt: 'Konecranes' },
  { src: '/images/clients/real-equipos.png', alt: 'Real Equipos' },
  { src: '/images/clients/montana.png', alt: 'Montana' },
  { src: '/images/clients/flores.png', alt: 'Flores' },
  { src: '/images/clients/eurogerm.png', alt: 'Eurogerm' },
] as const

export default function Clients({ dict }: ClientsProps) {
  return (
    <section id="clientes" className="bg-brand-cream py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title={dict['clients.section']}
          subtitle={dict['clients.subtitle']}
          className="mb-16"
        />

        <ScrollReveal>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.alt}
                className="flex h-20 items-center justify-center"
              >
                <img
                  src={client.src}
                  alt={client.alt}
                  className="max-h-full w-auto object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
