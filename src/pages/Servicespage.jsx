import React from 'react'
import Servicesbanner from '../container/Services/Servicesbanner'
import ServicesSection from '../container/Services/ServicesSection'
import AppointmentSection from '../container/home/AppointmentSection'
import ServiceSlider from '../container/Services/ServiceSlider'
import ScrollMotionLayout from '../ScrollMotionLayout'

const Servicespage = () => {
  return (
    <div>
        <ScrollMotionLayout>
      <Servicesbanner/>
      <ServicesSection/>
      <AppointmentSection/>
      <ServiceSlider/>
      </ScrollMotionLayout>
    </div>
  )
}

export default Servicespage
