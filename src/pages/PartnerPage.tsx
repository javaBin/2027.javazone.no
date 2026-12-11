import { Container, LinkButton, Packages, PageHeader } from '@/components'
import { PartnerBanner } from '@/components/PartnerBanner.tsx'
import pageMeta from '@/data/pageMeta.json'
import { useOpenGraph } from '@/hooks/useOpenGraph'

const PartnerPage = () => {
  useOpenGraph(pageMeta.partner)

  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title="JavaZone 2027 partners"
        actions={<LinkButton title="Watch the first partner meeting" link="https://vimeo.com/1251275834/b11fc37f0c" variant="secondary" />}
      >
        <p className="font-semibold text-ink">
          Partner registration opens January 15, 2027 at 10:00 Oslo time. The registration link will be published on this page.
        </p>
        <p>
          If you&apos;re interested in becoming a JavaZone partner, or have any questions, please email us at{' '}
          <a href="mailto:partner@java.no">partner@java.no</a>.
        </p>
      </PageHeader>
      <Container className="flex flex-col gap-16 pb-24 lg:pb-32">
        <section aria-labelledby="packages">
          <h2 id="packages" className="eyebrow m-0 mb-6">
            Packages and tickets
          </h2>
          <Packages />
        </section>
        <PartnerBanner />
      </Container>
    </>
  )
}

export default PartnerPage
