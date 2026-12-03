import { Formik , Form } from 'formik'
import React from 'react'
import OTP from '../Pages/Auth/OTP'
import { FiMail } from "react-icons/fi";
import {FiCheckCircle} from "react-icons/fi";
import {FiArrowRight} from "react-icons/fi";
import { IoMdArrowBack } from "react-icons/io";
import { Link } from 'react-router-dom';

export default function OTPForm() {
    const handleOTP = (values)=>{
        console.log(values)
    }
  return (
    <>
    <Formik initialValues={{OTP:"" }} onSubmit={(values)=>{
        handleOTP(values)
    }}>
        <Form className='bg-dark-surface border border-dark-surface-secondary rounded-md p-5 sm:p-8 h-fit w-full sm:w-fit mx-auto '>
            <div className="flex items-center justify-between rounded-2xl border border-dark-surface-secondary bg-dark-surface-secondary p-3">
                <div className="flex items-center gap-3 text-white">
                    <FiMail className="size-5 text-info" />
                    <span className="text-xs text-text-lable font-semibold">alex@example.com</span>
                </div>
                <button type="button" className="text-xs font-semibold text-info hover:text-sky-200">
                    Change
                </button>
            </div>
            <p className="mt-8 text-xs text-center font-bold tracking-wider text-white uppercase">
            6-digit security code
            </p>
            <div className="mt-4 flex justify-between gap-2">
            {Array.from({ length: 6 }).map((_, i) => (
                <input
                key={i}
                type="text"
                maxLength={1}
                className="h-12 w-full max-w-13 sm:h-14 rounded-xl border border-dark-border bg-dark-surface-secondary text-center text-xl font-bold text-white outline-none focus:border-sky-300 focus:ring-2 focus:ring-sky-300/60"
                />
            ))}
            </div>
            <div className="flex justify-center mt-6 rounded-2xl border border-dark-border bg-dark-surface-secondary py-3 ">
            <span className='text-sm text-slate-200 text-center'>Didn't get a code? Resend in </span>
            <span className="font-mono text-center font-bold text-white">00:36</span>
            </div>
            <button type="submit" className="mt-6 flex w-full sm:w-field-lg h-10.5    items-center justify-center gap-2 rounded-2xl bg-white border border-[#e5e5e5] py-3.5  shadow-lg hover:bg-gray-200 hover:scale-[1.02] hover:shadow-sm
            active:scale-95 active:bg-gray-300 cursor-pointer">
            <FiCheckCircle className="h-5 w-5" />
            <span className='font-semibold text-slate-800'>Verify &amp; Continue</span> 
            <FiArrowRight className="h-4 w-4" />
            </button>
            <Link to ="/Login"className='flex gap-0.5 justify-center items-center  mt-8'>
                <IoMdArrowBack className=" size-3 text-text-placeholder" />
                <span className='text-text-placeholder text-xs' >Back to Request Code</span>
            </Link>

        </Form>
    </Formik>
    </>
  )
}
