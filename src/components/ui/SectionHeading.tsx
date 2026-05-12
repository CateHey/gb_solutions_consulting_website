type SectionHeadingProps = {
  title: string
  subtitle?: string
  light?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`text-center ${className}`}>
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold ${
          light ? 'text-white' : 'text-brand-brown'
        }`}
      >
        {title}
      </h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3">
        <div className={`h-px w-12 ${light ? 'bg-gradient-to-r from-transparent to-brand-tan/50' : 'bg-gradient-to-r from-transparent to-brand-tan'}`} />
        <div className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-brand-tan/50' : 'bg-brand-tan'}`} />
        <div className={`h-px w-12 ${light ? 'bg-gradient-to-l from-transparent to-brand-tan/50' : 'bg-gradient-to-l from-transparent to-brand-tan'}`} />
      </div>
      {subtitle && (
        <p
          className={`mx-auto mt-5 max-w-2xl text-lg ${
            light ? 'text-white/70' : 'text-gray-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
