import React from 'react'
import HeadAuth from '../../Componants/HeadAuth'
import Secure from "../../assets/images/Secure.png"
import FormLogin from "../../Componants/FormLogin"

export default function Login() {
  return (
    <>
    <div className="Login bg-dark-background h-screen px-4 sm:px-8 lg:px-134 py-10">
      <HeadAuth badgetitle="Secure Sign In" badgeLogo={Secure} headtitle="Welcome back"
             p1="Sign in to your LinkVault account to access your saved links and collections." />
      <FormLogin className = "content-center"/>
    </div>
    </>
  )
}
