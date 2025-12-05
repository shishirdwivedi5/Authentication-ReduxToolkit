import React from 'react'
import { useForm } from 'react-hook-form'

import { NavLink, useNavigate } from 'react-router-dom';
import { postuseraction } from '../../../src/Actions/UserAction';
import { useDispatch } from 'react-redux';


const Register = () => {
  const dispatch = useDispatch()  // action ko dispatch krna padta hai 
  const nevigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const submit = (user) => {
    
    console.log(user)
    user.isAdmin = false
    user.cart = []
    reset()
    nevigate('/login')
    dispatch(postuseraction(user))
    console.log(user)

  }
  
  return (
    <>
      <form className='flex flex-col w-1/2  p-20 gap-5' onSubmit={handleSubmit(submit)}>
       <input className='border-b-2 outline-none text-white' placeholder='image' type='url'{...register("image")} />
        <input className='border-b-2 outline-none text-white' placeholder='User Name' type='text'{...register("userName")} />
         <input className='border-b-2 outline-none text-white' placeholder='number' type='number'{...register("number")} />
        <input className=' border-b-2 outline-none text-white' placeholder='Valid Email' type='email'{...register("email")} ></input>
        <input className=' border-b-2 outline-none text-white' placeholder='Password' type='password'{...register("password")} ></input>
        <button className='  bg-blue-700 text-white p-2 ' >Register now</button>
        <p className='mt-5 '>Don`t Have Account? <NavLink className='text-yellow-500' to='/login'>login </NavLink> </p>
      </form>


    </>
  )
}

export default Register