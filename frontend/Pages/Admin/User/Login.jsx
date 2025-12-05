import React from 'react'
import { useForm } from 'react-hook-form'

import { NavLink, useNavigate } from 'react-router-dom';
import { loginuseraction } from '../../../src/Actions/UserAction';
import { useDispatch } from 'react-redux';



const Login = () => {
  const dispatch = useDispatch()
  const nevigate =  useNavigate()
  const {
    register,
    handleSubmit,
    reset,

  } = useForm()

  const submit = (user) => {


    reset()
    dispatch(loginuseraction(user))
  nevigate('/')


  }

  return (
    <>
      <form className='flex flex-col w-1/2  p-20 gap-5' onSubmit={handleSubmit(submit)}>

        <input className=' border-b-2 outline-none text-white' placeholder='Valid Email' type='email'{...register("email")} />
        <input className=' border-b-2 outline-none text-white' placeholder='Password' type='password'{...register("password")} />
        <button className='  bg-blue-700 text-white p-2 '>Login User</button>
        <p className='mt-5 '>Don`t Have Account? <NavLink className='text-red-500' to='/register'>Register</NavLink> </p>
      </form>


    </>
  )
}

export default Login