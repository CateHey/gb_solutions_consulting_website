import { Building2, Monitor, RefreshCw } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

type AboutProps = {
  dict: Record<string, string>
  locale: string
}

const modalities = [
  { key: 'about.presencial', icon: Building2 },
  { key: 'about.virtual', icon: Monitor },
  { key: 'about.hibrido', icon: RefreshCw },
] as const

export default function About({ dict }: AboutProps) {
  return (
    <section id="nosotros" className="relative py-20 md:py-28 bg-gradient-to-b from-brand-cream to-white">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          title={dict['about.section']}
          className="mb-12"
        />

        <ScrollReveal>
          <p className="text-center text-lg leading-relaxed text-gray-700 md:text-xl">
            {dict['about.text']}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="mt-12 mx-auto max-w-xl rounded-2xl bg-gradient-to-br from-brand-beige/50 to-brand-tan/10 p-8 border border-brand-tan/20 text-center">
            <div className="relative">
              <span className="font-heading text-5xl leading-none text-brand-tan/50">&ldquo;</span>
              <blockquote className="font-heading text-xl italic text-brand-brown leading-relaxed md:text-2xl">
                {dict['about.tagline']}
              </blockquote>
              <span className="font-heading text-5xl leading-none text-brand-tan/50">&rdquo;</span>
            </div>

            <div className="mt-6 pt-5 border-t border-brand-tan/20">
              <p className="text-xs uppercase tracking-widest text-brand-brown/50 mb-3 font-medium">
                {dict['about.modality']}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {modalities.map(({ key, icon: Icon }) => (
                  <span
                    key={key}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-brand-brown shadow-sm border border-brand-tan/20"
                  >
                    <Icon className="h-4 w-4 text-brand-tan" />
                    {dict[key] ?? key}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
