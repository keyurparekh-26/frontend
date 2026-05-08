import React from 'react'
import Contactbanner from '../container/contact/Contactbanner'
import ContactInfo from '../container/contact/ContactInfo'
import ContactForm from '../container/contact/ContactForm'
import ScrollMotionLayout from '../ScrollMotionLayout'


const Contact = () => {
  return (
    <div>
          <ScrollMotionLayout>
      <Contactbanner/>
      <ContactInfo/>
      <ContactForm/>
      </ScrollMotionLayout>
    </div>
  )
}

export default Contact
