import React from 'react'
import Appointmentbanner from '../container/appointment/Appointmentbanner'
import AppointmentSection from '../container/home/AppointmentSection'
import OurBrands from '../container/appointment/OurBrands'
import ScrollMotionLayout from '../ScrollMotionLayout'

const Appointmentpage = () => {
  return (
    <div>
    <ScrollMotionLayout>
      <Appointmentbanner/>
      <AppointmentSection/>
      <OurBrands/>
      </ScrollMotionLayout>
    </div>
  )
}

export default Appointmentpage
