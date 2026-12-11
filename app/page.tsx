import React from 'react'
import AboutSection from '@/components/AboutSection'
import ProjectSection from '@/components/ProjectSection'
import ExperienceSection from '@/components/ExperienceSection'
import ContactSection from '@/components/ContactSection'
import SkillSection from '@/components/SkillSection'
import HeroParallax from '@/components/HeroParallax'
import BeyondCode from '@/components/BeyondCode'

const Page = () => {
  return (
    <div className="min-h-screen">

      <HeroParallax />

      {/* About Me Section (White background, modern and elegant) */}
      <AboutSection />

      <ProjectSection />

      <ExperienceSection />

      <SkillSection />

      <BeyondCode />

      <ContactSection />

    </div>
  )
}

export default Page