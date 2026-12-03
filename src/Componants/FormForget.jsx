import React from 'react'
import { Formik , Form } from 'formik';
import InputField from './InputField'
import { LuSend } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa6";
import { IoMdArrowBack } from "react-icons/io";
import { Link } from 'react-router-dom';

export default function FormReset() {
    const handleReset = (values)=>{
        console.log(values)
    }
  return (
    <>
    <Formik  initialValues={{email:""}} onSubmit={(values)=>{
        handleReset(values)}}>
        <Form className='bg-dark-surface border border-dark-surface-secondary rounded-md p-5 sm:p-8 h-fit w-full sm:w-fit mx-auto '>
          <label className='block text-text-lable '>REGISTERED EMAIL</label>
          <InputField name="email" type="email" placeholder="you@domain.com" />
          <button type='submit' className="btn  bg-white text-dark-surface hover:bg-gray-200 hover:scale-[1.02] hover:shadow-sm
            active:scale-95 active:bg-gray-300 cursor-pointer border-[#e5e5e5] rounded-2xl w-full sm:w-field-lg h-10.5 px-4 sm:px-32   flex items-center justify-center gap-1  py-4">
            <LuSend className='size-4 flex' />
            <span className='font-family text-[14px] whitespace-nowrap'>Send Verification Code</span>
            <FaArrowRight className=" size-4"/>
          </button>
          <Link to ="/Login"className='flex gap-0.5 justify-center items-center  mt-8'>
            <IoMdArrowBack className=" size-3 text-text-placeholder" />
            <span className='text-text-placeholder text-xs' >Back to Sign In</span>
          </Link>
        </Form>
      </Formik>
    </>
  )
}
