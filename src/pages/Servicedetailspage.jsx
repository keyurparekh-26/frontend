import React from 'react'
import ServiceDetailsbanner from '../container/Services/Service Details/ServiceDetailsbanner'
import ServiceDetailHero from '../container/Services/Service Details/ServiceDetailHero'
import ServiceDetailPage from '../container/Services/Service Details/ServiceDetailPage'
import ScrollMotionLayout from '../ScrollMotionLayout'

const Servicedetailspage = () => {
  return (
    <div>
        <ScrollMotionLayout>
      <ServiceDetailsbanner/>
      <ServiceDetailHero/>
      <ServiceDetailPage/>
      </ScrollMotionLayout>
    </div>
  )
}

export default Servicedetailspage
