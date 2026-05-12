'use client'

import {
  Shield,
  ClipboardCheck,
  FileText,
  Search,
  GraduationCap,
  HeartPulse,
  Activity,
  CheckCircle,
  Flame,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Shield,
  ClipboardCheck,
  FileText,
  Search,
  GraduationCap,
  HeartPulse,
  Activity,
  CheckCircle,
  Flame,
  Sparkles,
}

type CardProps = {
  title: string
  description: string
  icon: string
  href: string
  viewMoreText: string
}

export default function Card({
  title,
  description,
  icon,
  href,
  viewMoreText,
}: CardProps) {
  const IconComponent = iconMap[icon]

  return (
    <a
      href={href}
      className="group relative flex flex-col rounded-xl bg-gradient-to-br from-white to-brand-beige/30 p-6 shadow-md
                 border-l-4 border-transparent
                 transition-all duration-300
                 hover:-translate-y-2 hover:shadow-xl hover:border-l-brand-brown hover:from-white hover:to-white"
    >
      {IconComponent && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-beige text-brand-brown">
          <IconComponent className="h-6 w-6" />
        </div>
      )}

      <h3 className="mb-2 text-lg font-bold font-heading text-brand-brown">
        {title}
      </h3>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
        {description}
      </p>

      <span className="inline-flex items-center text-sm font-medium text-brand-brown transition-colors duration-200 group-hover:text-brand-coffee">
        {viewMoreText}
        <svg
          className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </span>
    </a>
  )
}
