import React from 'react'
import AboutBanner from '../container/About Us/AboutBanner'
import About from '../container/About Us/About'
import ServiceCards from '../container/About Us/ServiceCards'
import AnimatedCounterSection from '../container/home/AnimatedCounterSection'
import ChooseUs from '../container/About Us/ChooseUs'
import TestimonialSlider from '../container/About Us/TestimonialSlider'
import TeamSection from '../container/home/TeamSection'
import ScrollMotionLayout from '../ScrollMotionLayout'

const AboutUs = () => {
  return (
    <div>
      <ScrollMotionLayout>
      <AboutBanner/>
      <About/>
      <ServiceCards/>
      <AnimatedCounterSection/>
      <ChooseUs/>
      <TestimonialSlider/>
      <TeamSection/>
      </ScrollMotionLayout>
    </div>
  )
}

export default AboutUs
