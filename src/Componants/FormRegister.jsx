import React from 'react'
import {Field , Formik ,Form} from "formik"
import InputField from './InputField'
import Checkbox from './Checkbox'
import { MdOutlinePersonAddAlt } from "react-icons/md";
import OptionsLogin from './OptionsLogin';


export default function FormRegister() {
  const handleSignUP =(values)=>{
    console.log(values)
  }
  return (
    <>
    <Formik  initialValues={{Name:"",email:"",password:"",ConfirmPassword:"",term:false}} onSubmit={(values)=>{
      handleSignUP(values)
    }} >
        <Form className='bg-dark-surface border border-dark-surface-secondary rounded-md p-5 sm:p-8 h-fit w-full sm:w-fit mx-auto '>
            <label className='block text-text-lable '>FULL NAME</label>
            <InputField name="Name" type="text" placeholder={"Sarah Connor"} />
            <label className='block text-text-lable '>EMAIL ADDRESS</label>
            <InputField name="email" type="email" placeholder="you@domain.com" />
            <label className='block text-text-lable '>PASSWORD</label>
            <InputField name="password" type="password" placeholder="At least 8 characters" />
            <label className='block text-text-lable '>CONFIRM PASSWORD</label>
            <InputField name="ConfirmPassword" type="password" placeholder="Repeat your password" />
            <Checkbox name="terms" label={<>I agree to LinkVault's <a href="/terms" className='underline'>Terms of Service</a> and <a href="/PrivacyPolicy" className='underline'>Privacy Policy</a></>} />
            <button type='submit' className="btn bg-white text-dark-surface hover:bg-gray-200 hover:scale-[1.02] hover:shadow-sm
             active:scale-95 active:bg-gray-300 cursor-pointer border-[#e5e5e5] rounded-2xl w-full sm:w-field-lg h-10.5  sm:px-32  flex items-center justify-center gap-0.5  py-4">
                <MdOutlinePersonAddAlt className='size-4' />
                <span className='font-family text-[14px]'>Create Account</span>
            </button>
            <OptionsLogin title="OR SIGN UP WITH" ask="Already have an account? " link="Sign In" to="/Login"/>
        </Form>
        
    </Formik>
    </>
  )
}
