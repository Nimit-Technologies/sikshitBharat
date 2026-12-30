import Eyebrow from '@/shared/components/common/eyebrow'

// Eyebrow, heading and description that open a landing page section.
const SectionIntro = ({ data, isCentered = false }) => (
  <>
    <Eyebrow className={isCentered ? 'mb-6 justify-center' : 'mb-6'} textClassName="text-[11px]">
      {data.eyebrow}
    </Eyebrow>

    <h2 className="font-display text-3xl leading-tight text-forest sm:text-4xl lg:text-[48px]">
      {data.title}
    </h2>

    <p className="mt-5 text-sm leading-7 text-muted-ink sm:text-base lg:text-[17px]">{data.description}</p>
  </>
)

export default SectionIntro
