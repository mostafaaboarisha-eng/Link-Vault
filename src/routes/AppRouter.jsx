import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from '../Pages/Auth/Register'
import Login from '../Pages/Auth/Login'
import ForgetPassword from '../Pages/Auth/ForgetPassword'
import OTP from '../Pages/Auth/OTP'
import ResetPassword from '../Pages/Auth/ResetPassword'


export default function AppRouter() {
  return (
    <>
    <Routes>
        <Route path='/' element={<Register/>} />
        <Route path='Login' element={<Login/>}/>
        <Route path='ForgetPassword' element={<ForgetPassword/>}/>
        <Route path='OTP' element={<OTP/>}/>
        <Route path='ResetPassword' element = {<ResetPassword/>}/>
    </Routes>
    </>
  )
}
