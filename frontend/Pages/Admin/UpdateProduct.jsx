import React from 'react'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { API } from '../../Api/Axios'
import { useDispatch, useSelector } from 'react-redux'
import { putproductaction } from '../../src/Actions/ProductAction'

const UpdateProduct = () => {

 
 const { id } = useParams()
  const products = useSelector((state) => state.productReducer.products)
  const product = products?.find((product) => product.id == id)

// const product = useSelector((state)=> state. productReducer.products)
console.log(product)
const dispatch=useDispatch()
   // Action ko dispatch krna padta hai 
  const nevigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,

  } = useForm({
    defaultValues : {
      image : product.image,
      title : product.title,
      price : product.price,
      discription : product.discription,
      category : product.category
    }
    
  })


  // const products =  useSelector((state)=> state. productReducer.products)
  // const product = products?.find((pro)=> pro.id === id)

  const submit = async(updateData) => {
   dispatch( putproductaction(id,updateData))

    //   try {
    // const res =  await API.put(`/product/${id}`,updateData)
    // console.log(res)
    // } catch (error) {
    //   console.log(error)
    // }
    
    

  
    

    reset()
  
    nevigate('/product')


  }

const users = useSelector((state)=> state. userReducer.users)



  return  (
    <>
      <form className='flex flex-col w-1/2  p-20 gap-5' onSubmit={handleSubmit(submit)}>
        <input className=' border-b-2 outline-none text-white' placeholder='image url' type='url'{...register("image")} ></input>
        <input className='border-b-2 outline-none text-white' placeholder='title' type='text'{...register("title")} />
        <input className=' border-b-2 outline-none text-white' placeholder='Price' type='number'{...register("price")} ></input>
        <textarea className=' border-b-2 outline-none text-white' placeholder='discription' type='text'{...register("discription")} ></textarea>
        <input className=' border-b-2 outline-none text-white' placeholder='category' type='text'{...register("category")} ></input>
        <button className='  bg-blue-700 text-white p-2 ' >Update now  </button>

      </form>


    </>
  )
}

export default UpdateProduct