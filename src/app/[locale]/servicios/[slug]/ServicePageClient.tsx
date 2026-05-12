'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Award } from 'lucide-react'

interface ServicePageClientProps {
  includesTitle: string
  includes: string[]
  valueAdded: string | null
  valueAddedTitle: string
  modalities: string
}

export default function ServicePageClient({
  includesTitle,
  includes,
  valueAdded,
  valueAddedTitle,
}: ServicePageClientProps) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-brand-brown mb-8">
        {includesTitle}
      </h2>
      <ul className="space-y-4">
        {includes.map((item, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            className="flex items-start gap-3"
          >
            <CheckCircle className="w-5 h-5 text-brand-brown mt-0.5 shrink-0" />
            <span className="text-gray-700">{item}</span>
          </motion.li>
        ))}
      </ul>

      {valueAdded && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 bg-brand-beige rounded-xl p-6 border-l-4 border-brand-brown"
        >
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-5 h-5 text-brand-brown" />
            <h3 className="font-heading text-lg font-semibold text-brand-brown">
              {valueAddedTitle}
            </h3>
          </div>
          <p className="text-gray-700">{valueAdded}</p>
        </motion.div>
      )}
    </div>
  )
}
