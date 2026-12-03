import React from 'react'
import HeadAuth from '../../Componants/HeadAuth'
import OTPLogo from "../../assets/images/OTP logo.png"
import OTPForm from '../../Componants/OTPForm'

export default function OTP() {
  return (
    <>
    <div className="OTP  bg-dark-background h-screen px-4 sm:px-8 lg:px-134 py-10 flex flex-col justify-center">
      <HeadAuth badgetitle="Identity Verification"  badgeLogo={OTPLogo} headtitle="Enter verification code"
                p1="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity." />
      <OTPForm/>

    </div>
    </>
  )
}
