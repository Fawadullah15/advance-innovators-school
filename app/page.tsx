import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { FirstStepSection } from '@/components/sections/first-step-section'
import { ClassroomsSection } from '@/components/sections/classrooms-section'
import { PrincipalSection } from '@/components/sections/principal-section'
import { LearningExperienceSection } from '@/components/sections/learning-experience-section'
import { ValuesSection } from '@/components/sections/values-section'
import { FacilitiesSection } from '@/components/sections/facilities-section'
import { ParentTrustSection } from '@/components/sections/parent-trust-section'
import { GallerySection } from '@/components/sections/gallery-section'
import { AdmissionsCTASection } from '@/components/sections/admissions-cta-section'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="bg-background">
      <Navigation />
      <HeroSection />
      <FirstStepSection />
      <ClassroomsSection />
      <PrincipalSection />
      <LearningExperienceSection />
      <ValuesSection />
      <FacilitiesSection />
      <ParentTrustSection />
      <GallerySection />
      <AdmissionsCTASection />
      <ContactSection />
      <Footer />
    </main>
  )
}
