import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import './globals.css'

const display = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', weight: ['500','600','700'] })
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: { default: 'Blessed Alphonsa Convent High School', template: '%s | Blessed Alphonsa Convent High School' },
  description: 'English-medium, co-educational school in Ramakrishnapur, Mancherial. Telangana State syllabus, IIT Foundation and holistic development.',
  openGraph: { title: 'Blessed Alphonsa Convent High School', description: 'Learning that builds bright minds and kind hearts.', type: 'website' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema={"@context":"https://schema.org","@type":"School","name":"Blessed Alphonsa Convent High School","address":{"@type":"PostalAddress","streetAddress":"Near Super Bazar, Ramakrishnapur","addressLocality":"Mancherial","addressRegion":"Telangana","postalCode":"504301","addressCountry":"IN"}};
  return <html lang="en"><body className={`${display.variable} ${sans.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>{children}</body></html>
}
