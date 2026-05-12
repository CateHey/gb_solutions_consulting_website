import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Mission from '@/components/sections/Mission'
import Services from '@/components/sections/Services'
import Stats from '@/components/sections/Stats'
import Clients from '@/components/sections/Clients'
import Contact from '@/components/sections/Contact'

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale as Locale)

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Mission locale={locale} dict={dict} />
      <Services locale={locale} dict={dict} />
      <Stats locale={locale} dict={dict} />
      <Clients locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
    </>
  )
}
