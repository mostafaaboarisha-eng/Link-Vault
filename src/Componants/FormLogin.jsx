import React from 'react'
import { Formik , Form , Field } from 'formik'
import InputField from './InputField'
import Checkbox from './Checkbox'
import { FaArrowRightToBracket } from "react-icons/fa6";
import OptionsLogin from './OptionsLogin';
import { Link } from 'react-router-dom';

export default function FormLogin() {
    const handleLogin = (values)=>{
        console.log(values)
    }
  return (
    <>
    <Formik initialValues={{email:"" ,password:""}} onSubmit={(values)=>{
        handleLogin(values)
    }}>
        <Form className='bg-dark-surface border border-dark-surface-secondary rounded-md p-5 sm:p-8 h-fit w-full sm:w-fit mx-auto'>
            <label className='block text-text-lable '>EMAIL ADDRESS</label>
            <InputField name="email" type="email" placeholder="you@domain.com" />
        
            <div className="flex items-center justify-between mb-1">
                <label className='text-text-lable '>PASSWORD</label>
                <Link to="/ForgetPassword" className=' text-xs text-info'>Forgot password?</Link>
            </div>
            <InputField name="password" type="password" placeholder="At least 8 characters" />
            
            <Checkbox name="Remember" label="Remember me on this device" />
            <button type='submit' className="btn bg-white text-dark-surface hover:bg-gray-200 hover:scale-[1.02] hover:shadow-sm
                active:scale-95 active:bg-gray-300 cursor-pointer border-[#e5e5e5] rounded-2xl w-full sm:w-field-lg h-10.5 px-4 sm:px-32   flex items-center justify-center gap-1  py-4">
                <FaArrowRightToBracket className='size-4' />
                <span className='font-family text-[14px]'>Sign In</span>
            </button>
            <OptionsLogin title="OR CONTINUE WITH" ask="Don't have an account? " link="Create one now" to="/"/>
        </Form>
    </Formik>
    </>
  )
}
