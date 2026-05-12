import {
  Handshake,
  Target,
  ShieldCheck,
  Lightbulb,
  Link,
  Award,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import ScrollReveal from '@/components/ui/ScrollReveal'

type MissionProps = {
  dict: Record<string, string>
  locale: string
}

type ValueItem = {
  nameKey: string
  descKey: string
  icon: LucideIcon
}

const values: ValueItem[] = [
  { nameKey: 'values.cercania', descKey: 'values.cercania.desc', icon: Handshake },
  { nameKey: 'values.impacto', descKey: 'values.impacto.desc', icon: Target },
  { nameKey: 'values.confianza', descKey: 'values.confianza.desc', icon: ShieldCheck },
  { nameKey: 'values.innovacion', descKey: 'values.innovacion.desc', icon: Lightbulb },
  { nameKey: 'values.compromiso', descKey: 'values.compromiso.desc', icon: Link },
  { nameKey: 'values.excelencia', descKey: 'values.excelencia.desc', icon: Award },
]

export default function Mission({ dict }: MissionProps) {
  return (
    <>
      {/* Mission banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#3a3127] via-brand-coffee to-brand-brown py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,180,154,0.1),transparent_60%)]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-tan/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-tan/30 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionHeading
            title={dict['mission.section']}
            light
            className="mb-10"
          />
          <ScrollReveal>
            <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-white/90">
              {dict['mission.text']}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values section */}
      <section className="relative bg-gradient-to-b from-brand-cream to-brand-beige py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            title={dict['values.section']}
            className="mb-16"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={item.nameKey} delay={index * 0.1}>
                  <div className="group rounded-xl bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-transparent hover:border-brand-tan/30">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-brand-beige to-brand-tan/20 transition-colors duration-300 group-hover:from-brand-brown group-hover:to-brand-coffee">
                      <Icon className="h-6 w-6 text-brand-brown transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-brand-brown font-heading">
                      {dict[item.nameKey] ?? item.nameKey}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {dict[item.descKey] ?? item.descKey}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
