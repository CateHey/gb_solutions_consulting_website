'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

type HeroProps = {
  dict: Record<string, string>
  locale: string
}

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' as const },
  },
}

export default function Hero({ dict }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-coffee"
    >
      {/* Subtle diagonal accent */}
      <div className="absolute inset-0">
        <div className="absolute -right-[20%] -top-[20%] h-[140%] w-[60%] rotate-12 bg-brand-brown/40" />
        <div className="absolute -left-[10%] -bottom-[30%] h-[80%] w-[50%] -rotate-6 bg-brand-brown/20" />
      </div>

      {/* Subtle grain texture */}
      <div className="absolute inset-0 opacity-[0.035]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-tan/0 via-brand-tan/40 to-brand-tan/0" />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeUp} className="mb-10 flex justify-center">
          <img
            src="/images/logo.png"
            alt=""
            className="h-20 w-auto brightness-0 invert opacity-70"
          />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="font-heading text-5xl font-bold text-white md:text-7xl lg:text-8xl tracking-tight"
        >
          {dict['hero.title1']}
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-2xl font-light tracking-[0.3em] text-brand-tan md:text-4xl"
        >
          {dict['hero.title2']}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mx-auto my-10 flex items-center justify-center gap-4"
        >
          <div className="h-px w-20 bg-brand-tan/40" />
          <div className="h-2 w-2 rotate-45 border border-brand-tan/40" />
          <div className="h-px w-20 bg-brand-tan/40" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-lg text-white/85 md:text-xl font-light leading-relaxed"
        >
          {dict['hero.tagline']}
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-3 text-xs uppercase tracking-[0.35em] text-brand-tan/70 font-medium"
        >
          {dict['hero.subtitle']}
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#servicios"
            className="group relative inline-flex items-center justify-center rounded-sm bg-brand-tan px-10 py-4 text-sm font-semibold uppercase tracking-wider text-brand-coffee transition-all duration-300 hover:bg-white hover:scale-[1.02] shadow-lg shadow-black/15"
          >
            {dict['hero.cta1']}
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-sm border border-white/25 px-10 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-brand-tan/60 hover:text-brand-tan"
          >
            {dict['hero.cta2']}
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom clean edge - thin line separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-brand-tan/15" />

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="h-6 w-6 text-brand-tan/40" />
      </motion.div>
    </section>
  )
}
