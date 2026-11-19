import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Service Zones in Kistareddypet',
  alternates: { canonical: '/services-zones' },
  description:
    'Home tuition enquiries in Kistareddypet and Hitech City, Telangana. Nearby localities may enquire; tutor availability is confirmed before matching.',
  keywords: [
    'service zones',
    'coverage areas',
    'home tutors near me in Kistareddypet',
    'home tuition areas',
    'Narendar Home Tuitions',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Home tuition in Kistareddypet and Hitech City"
        description="We welcome enquiries from Kistareddypet, Hitech City and nearby localities. Tutor availability is confirmed for each address before arranging a match."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
