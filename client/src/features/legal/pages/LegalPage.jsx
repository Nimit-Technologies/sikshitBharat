import Container from '@/shared/components/common/container'

// Shows one document from data/legalText.js.
const LegalPage = ({ document: { title, updatedOn, sections } }) => (
  <main className="min-h-[60vh] bg-ivory py-14 font-sans text-ink lg:py-20">
    <Container>
      <div className="flex max-w-[760px] flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[34px] leading-tight text-forest lg:text-[44px]">{title}</h1>
          {updatedOn && <p className="text-sm text-muted-ink">Last updated {updatedOn}</p>}
        </div>

        {sections.length === 0 && (
          <p className="text-base leading-relaxed text-muted-ink">
            This text has not been published yet. It will appear on this page.
          </p>
        )}

        {sections.map(({ heading, paragraphs }) => (
          <section key={heading} className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold text-forest">{heading}</h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted-ink">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </Container>
  </main>
)

export default LegalPage
