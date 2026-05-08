import React from 'react'
import HeroSection from '../container/home/HeroSection'
import About from '../container/About Us/About'
import OurServices from '../container/home/OurServices'
import WhyChooseUs from '../container/home/WhyChooseUs'
import ProjectsWithCounter from '../container/home/ProjectsWithCounter'
import BrandsSection from '../container/home/BrandsSection'
// import TestimonialsSection from '../container/home/TestimonialsSection'
// import TeamSection from '../container/home/TeamSection'
import AppointmentSection from '../container/home/AppointmentSection'
import ScrollMotionLayout from '../ScrollMotionLayout'
// import BlogSection from '../container/home/BlogSection'
import AnimatedCounterSection from '../container/home/AnimatedCounterSection'

const Home = () => {
  return (
    <div>
      <ScrollMotionLayout>
      <HeroSection/>
      <About/>
      <OurServices/>
      <WhyChooseUs/>
      <ProjectsWithCounter/>
      <AnimatedCounterSection/>
      <BrandsSection/>
      {/* <TestimonialsSection/> */}
      {/* <TeamSection/> */}
      <AppointmentSection/>
      {/* <BlogSection/> */}
      </ScrollMotionLayout>
    </div>
  )
}

export default Home
