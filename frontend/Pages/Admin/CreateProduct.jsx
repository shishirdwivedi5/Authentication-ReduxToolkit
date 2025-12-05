import React from 'react'
import { useForm } from 'react-hook-form'

import { NavLink, useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { postproductaction } from '../../src/Actions/ProductAction';



const Register = () => {
    const dispatch = useDispatch()  // Action ko dispatch krna padta hai 
    const nevigate = useNavigate()
    const {
        register,
        handleSubmit,
        reset,

    } = useForm()

    const submit = (produstData) => {



        reset()
        dispatch(postproductaction(produstData))
        nevigate('/product')


    }

    return (
        <>
            <form className='flex flex-col w-1/2  p-20 gap-5' onSubmit={handleSubmit(submit)}>
                <input className=' border-b-2 outline-none text-white' placeholder='image url' type='url'{...register("image")} ></input>
                <input className='border-b-2 outline-none text-white' placeholder='title' type='text'{...register("title")} />
                <input className=' border-b-2 outline-none text-white' placeholder='Price' type='number'{...register("price")} ></input>
                <textarea className=' border-b-2 outline-none text-white' placeholder='discription' type='text'{...register("discription")} ></textarea>
                <input className=' border-b-2 outline-none text-white' placeholder='category' type='text'{...register("category")} ></input>
                <button className='  bg-blue-700 text-white p-2 ' >Create Product </button>

            </form>


        </>
    )
}

export default Register