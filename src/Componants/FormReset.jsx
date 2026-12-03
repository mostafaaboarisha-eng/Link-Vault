import React from 'react'
import { Formik , Form } from 'formik'
import { FiMail } from "react-icons/fi";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { LuKeyRound } from "react-icons/lu";
import InputField from './InputField'
import OptionsLogin from './OptionsLogin';
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa6";

export default function FormReset() {
    const handleRest = (values)=>{
        console.log(values)
    }
  return (
    <>
    <Formik initialValues={{password:"",ConfirmPassword:""}} onSubmit={(values)=>{
            handleRest(values)}}>
                <Form className='bg-dark-surface border border-dark-surface-secondary rounded-md p-5 sm:p-8 h-fit w-full sm:w-fit mx-auto '>
                    <div className="w-full sm:w-field-lg h-10.5    flex items-center justify-between mb-6 rounded-2xl border border-dark-surface-secondary bg-dark-surface-secondary p-3">
                        <div className="flex items-center gap-3 text-white">
                            <FiMail className="size-5 text-info" />
                            <span className="text-xs text-text-lable font-semibold">alex@example.com</span>
                        </div>
                        <span className="flex items-center text-xs font-semibold text-success">
                            <MdOutlineVerifiedUser className='flex'/>
                            Verified Email
                        </span>
                    </div>
                    <label className='block text-text-lable '>NEW PASSWORD</label>
                    <InputField name="password" type="password" placeholder="At least 8 characters" />
                    <label className='block text-text-lable '>CONFIRM NEW PASSWORD</label>
                    <InputField name="ConfirmPassword" type="password" placeholder="Repeat your password" />
                    <button type='submit' className="btn bg-white text-dark-surface hover:bg-gray-200 hover:scale-[1.02] hover:shadow-sm
                        active:scale-95 active:bg-gray-300 cursor-pointer border-[#e5e5e5] rounded-2xl w-full sm:w-field-lg h-10.5  sm:px-32  flex items-center justify-center gap-0.5  py-4">
                        <LuKeyRound className='size-4' />
                        <span className='font-family text-[14px]'>Reset Password</span>
                    </button>
                    <div className="ask flex justify-center mt-4">
                        <span className='text-text-placeholder text-xs'>Remember your credentials?</span>
                        <Link to="/Login" className='underline text-surface-secondary text-xs flex gap-0.5 items-center'>
                            Sign In
                            <FaArrowRight className=" size-3"/>
                        </Link>
                    </div>
                </Form>
    </Formik>
    </>
  )
}
