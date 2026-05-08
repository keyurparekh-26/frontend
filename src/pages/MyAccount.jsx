import React from 'react'
import AccountBanner from '../container/my account/Accountbanner'
import AuthPage from '../container/my account/AuthPage'
import ScrollMotionLayout from '../ScrollMotionLayout'

const MyAccount = () => {
  return (
    <div>
        <ScrollMotionLayout>
      <AccountBanner/>
      <AuthPage/>
      </ScrollMotionLayout>
    </div>
  )
}

export default MyAccount
