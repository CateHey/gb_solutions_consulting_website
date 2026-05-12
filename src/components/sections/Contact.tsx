'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MessageCircle } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { CONTACT } from '@/lib/constants'
import { SERVICES } from '@/lib/services-data'

type ContactProps = {
  dict: Record<string, string>
  locale: string
}

const contactSchema = z.object({
  name: z.string().min(1, 'required'),
  company: z.string().min(1, 'required'),
  email: z.string().min(1, 'required').email('invalid_email'),
  phone: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(1, 'required'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function Contact({ dict }: ContactProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: 'YOUR_ACCESS_KEY',
          ...data,
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch {
      setSubmitStatus('error')
    }
  }

  const inputClasses =
    'w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-900 transition-colors duration-200 placeholder:text-gray-400 focus:border-brand-brown focus:outline-none focus:ring-2 focus:ring-brand-brown/20'

  return (
    <section id="contacto" className="bg-brand-beige py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          title={dict['contact.section']}
          subtitle={dict['contact.subtitle']}
          className="mb-16"
        />

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Left: Contact form */}
          <ScrollReveal direction="left" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-xl bg-white p-8 shadow-sm"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                    {dict['contact.name'] ?? 'Nombre'} *
                  </label>
                  <input
                    id="name"
                    type="text"
                    className={inputClasses}
                    placeholder={dict['contact.namePlaceholder'] ?? 'Tu nombre'}
                    {...register('name')}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                      {dict['contact.required'] ?? 'Este campo es requerido'}
                    </p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-gray-700">
                    {dict['contact.company'] ?? 'Empresa'} *
                  </label>
                  <input
                    id="company"
                    type="text"
                    className={inputClasses}
                    placeholder={dict['contact.companyPlaceholder'] ?? 'Tu empresa'}
                    {...register('company')}
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-red-500">
                      {dict['contact.required'] ?? 'Este campo es requerido'}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                    {dict['contact.email'] ?? 'Email'} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={inputClasses}
                    placeholder={dict['contact.emailPlaceholder'] ?? 'tu@email.com'}
                    {...register('email')}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.email.message === 'invalid_email'
                        ? (dict['contact.invalidEmail'] ?? 'Email inválido')
                        : (dict['contact.required'] ?? 'Este campo es requerido')}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-gray-700">
                    {dict['contact.phone'] ?? 'Teléfono'}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={inputClasses}
                    placeholder={dict['contact.phonePlaceholder'] ?? '+51 999 999 999'}
                    {...register('phone')}
                  />
                </div>
              </div>

              {/* Service select */}
              <div className="mt-6">
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-gray-700">
                  {dict['contact.service'] ?? 'Servicio de interés'}
                </label>
                <select
                  id="service"
                  className={inputClasses}
                  {...register('service')}
                >
                  <option value="">
                    {dict['contact.selectService']}
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {dict[service.titleKey] ?? service.titleKey}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="mt-6">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700">
                  {dict['contact.message'] ?? 'Mensaje'} *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={inputClasses}
                  placeholder={dict['contact.messagePlaceholder'] ?? '¿En qué podemos ayudarte?'}
                  {...register('message')}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">
                    {dict['contact.required'] ?? 'Este campo es requerido'}
                  </p>
                )}
              </div>

              {/* Submit */}
              <div className="mt-8">
                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto"
                >
                  {isSubmitting
                    ? (dict['contact.sending'] ?? 'Enviando...')
                    : dict['contact.send']}
                </Button>
              </div>

              {/* Status messages */}
              {submitStatus === 'success' && (
                <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {dict['contact.success'] ?? 'Mensaje enviado con éxito. Nos pondremos en contacto pronto.'}
                </p>
              )}
              {submitStatus === 'error' && (
                <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {dict['contact.error'] ?? 'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.'}
                </p>
              )}
            </form>
          </ScrollReveal>

          {/* Right: Contact info */}
          <ScrollReveal direction="right" className="lg:col-span-2">
            <div className="rounded-xl bg-brand-brown p-8 text-white">
              <h3 className="mb-8 font-heading text-2xl font-bold">
                {dict['contact.info']}
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="flex items-start gap-4 transition-opacity duration-200 hover:opacity-80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">
                      {dict['contact.info.phone'] ?? 'Teléfono'}
                    </p>
                    <p className="font-medium">{CONTACT.phoneDisplay}</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-start gap-4 transition-opacity duration-200 hover:opacity-80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">
                      {dict['contact.info.email'] ?? 'Email'}
                    </p>
                    <p className="font-medium">{CONTACT.email}</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 transition-opacity duration-200 hover:opacity-80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">WhatsApp</p>
                    <p className="font-medium">
                      {dict['contact.whatsapp']}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
