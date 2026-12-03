import React from 'react'
import FormRegister from '../../Componants/FormRegister'
import HeadAuth from '../../Componants/HeadAuth'
import star from "../../assets/images/star.png"

export default function Register() {
  return (
    <>
    <div className="bg-dark-background  h-full px-4 sm:px-8 lg:px-134 py-10">
      <HeadAuth badgetitle="Free Vault Account" badgeLogo={star} headtitle="Create your account"
       p1="Join LinkVault to store, tag, and organize all your essential
        bookmarks in one secure vault." />
      <FormRegister/>
    </div>
    </>
  )
}
