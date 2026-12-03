import React from 'react'
import HeadAuth from '../../Componants/HeadAuth'
import Key from "../../assets/images/Key.png"
import FormReset from '../../Componants/FormReset'

export default function ResetPassword() {
  return (
    <>
    <div className="Reset  bg-dark-background h-screen px-4 sm:px-8 lg:px-134 py-10 flex flex-col justify-center">
        <HeadAuth badgetitle="Security Verification"  badgeLogo={Key} headtitle="Reset Your Password"
          p1="Enter your 6-digit OTP code and choose a new secure password for your vault." />
        <FormReset/>    
    </div>
    </>
  )
}
