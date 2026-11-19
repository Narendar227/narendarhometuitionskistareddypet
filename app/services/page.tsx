import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Home Tuition Services in Kistareddypet and Hitech City',
  alternates: { canonical: '/services' },
  description:
    'Home tuition services in Kistareddypet and Hitech City — private tutors, one-to-one tutoring, board exam preparation and academic support for CBSE, ICSE and State Board.',
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Complete home tutoring solutions"
        description="From everyday homework help to exam preparation, explore one-to-one home tuition enquiries for Kistareddypet, Hitech City and nearby areas."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}
