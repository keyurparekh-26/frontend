import React from 'react'
import Teambanner from '../container/team/Teambanner'
import TeamMember from '../container/team/TeamMember'
import BrandsSection from '../container/home/BrandsSection'
import ScrollMotionLayout from '../ScrollMotionLayout'

const Teampage = () => {
  return (
    <div>
        <ScrollMotionLayout>
      <Teambanner/>
      <TeamMember/>
      <BrandsSection/>
      </ScrollMotionLayout>
    </div>
  )
}

export default Teampage
