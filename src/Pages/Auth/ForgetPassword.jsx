import React from 'react'
import FormForget from '../../Componants/FormForget';
import key from "../../assets/images/Key.png"
import HeadAuth from "../../Componants/HeadAuth"

export default function ResetPassword() {
  return (
    <>
    <div className="ResetPassword  bg-dark-background h-screen px-4 sm:px-8 lg:px-134 py-10 flex flex-col justify-center">
      <HeadAuth badgetitle="Password Recovery"  badgeLogo={key} headtitle="Reset your password"
             p1="Forgot your password? Enter your email address and we will
             send you a 6-digit verification code to reset it." />
      <FormForget/>
    </div>
    </>
  )
}
