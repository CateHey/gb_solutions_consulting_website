'use client'

import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { STATS } from '@/lib/constants'

type StatsProps = {
  dict: Record<string, string>
  locale: string
}

export default function Stats({ dict }: StatsProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-brand-coffee via-brand-brown to-brand-coffee py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,180,154,0.08),transparent_70%)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-tan/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-tan/20 to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map((stat, index) => (
            <div key={stat.key} className="relative">
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={dict[stat.key] ?? stat.key}
              />
              {index < STATS.length - 1 && (
                <div className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-brand-tan/30 to-transparent md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
