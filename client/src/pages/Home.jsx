import Header from '@/features/landingPage/components/layout/header.jsx'
import Footer from '@/features/landingPage/components/layout/footer.jsx'

import HeroSection from '@/features/landingPage/components/sections/heroSection.jsx'
import FeatureStrip from '@/features/landingPage/components/sections/featureStrip.jsx'
import PurposeSection from '@/features/landingPage/components/sections/purposeSection.jsx'
import ParticipationSection from '@/features/landingPage/components/sections/participationSection.jsx'
import JourneySection from '@/features/landingPage/components/sections/journeySection.jsx'
import AspirationsSection from '@/features/landingPage/components/sections/aspirationsSection.jsx'
import StudentStoriesSection from '@/features/landingPage/components/sections/studentStoriesSection.jsx'
import SupportWaysSection from '@/features/landingPage/components/sections/supportWaysSection.jsx'
import TransparencySection from '@/features/landingPage/components/sections/transparencySection.jsx'
import ImpactSection from '@/features/landingPage/components/sections/impactSection.jsx'
import TestimonialSection from '@/features/landingPage/components/sections/testimonialSection.jsx'
import FaqSection from '@/features/landingPage/components/sections/faqSection.jsx'
import CtaSection from '@/features/landingPage/components/sections/ctaSection.jsx'

import landingPageData from '@/features/landingPage/data/landingPageData.js'

const Home = () => {
  return (
    <>
      {/* Header */}
      <Header data={landingPageData.header} />

      {/* Main Landing Page */}
      <main>
        <HeroSection data={landingPageData.hero} />

        <FeatureStrip data={landingPageData.featureStrip} />

        <PurposeSection data={landingPageData.purpose} />

        <ParticipationSection data={landingPageData.participation} />

        <JourneySection data={landingPageData.journey} />

        <AspirationsSection data={landingPageData.aspirations} />

        <StudentStoriesSection data={landingPageData.studentStories} />

        <SupportWaysSection data={landingPageData.supportWays} />

        <TransparencySection data={landingPageData.transparency} />

        <ImpactSection data={landingPageData.impact} />

        <TestimonialSection data={landingPageData.testimonials} />

        <FaqSection data={landingPageData.faq} />

        <CtaSection data={landingPageData.cta} />
      </main>

      {/* Footer */}
      <Footer data={landingPageData.footer} />
    </>
  )
}

export default Home
