import Header from '@/shared/components/layout/header'
import Footer from '@/shared/components/layout/footer'

import HeroSection from '@/features/landingPage/components/sections/heroSection'
import FeatureStrip from '@/features/landingPage/components/sections/featureStrip'
import PurposeSection from '@/features/landingPage/components/sections/purposeSection'
import ParticipationSection from '@/features/landingPage/components/sections/participationSection'
import JourneySection from '@/features/landingPage/components/sections/journeySection'
import AspirationsSection from '@/features/landingPage/components/sections/aspirationsSection'
import StudentStoriesSection from '@/features/landingPage/components/sections/studentStoriesSection'
import SupportWaysSection from '@/features/landingPage/components/sections/supportWaysSection'
import TransparencySection from '@/features/landingPage/components/sections/transparencySection'
import ImpactSection from '@/features/landingPage/components/sections/impactSection'
import TestimonialSection from '@/features/landingPage/components/sections/testimonialSection'
import FaqSection from '@/features/landingPage/components/sections/faqSection'
import CtaSection from '@/features/landingPage/components/sections/ctaSection'

import landingPageData from '@/features/landingPage/data/landingPageData'

// Render order of the landing page; each entry pairs a section with its key in landingPageData.
const sections = [
  [HeroSection, 'hero'],
  [FeatureStrip, 'featureStrip'],
  [PurposeSection, 'purpose'],
  [ParticipationSection, 'participation'],
  [JourneySection, 'journey'],
  [AspirationsSection, 'aspirations'],
  [StudentStoriesSection, 'studentStories'],
  [SupportWaysSection, 'supportWays'],
  [TransparencySection, 'transparency'],
  [ImpactSection, 'impact'],
  [TestimonialSection, 'testimonials'],
  [FaqSection, 'faq'],
  [CtaSection, 'cta'],
]

const Home = () => (
  <>
    <Header data={landingPageData.header} />

    <main>
      {sections.map(([Section, key]) => (
        <Section key={key} data={landingPageData[key]} />
      ))}
    </main>

    <Footer data={landingPageData.footer} />
  </>
)

export default Home
