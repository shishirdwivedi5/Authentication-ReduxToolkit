import React, { useEffect } from 'react'
import Navbar from '../Components/Navbar'
import MainRoute from '../Routes/MainRoute'
import { deleteuseraction, getuserdetails } from './Actions/UserAction'
import { useDispatch, useSelector } from 'react-redux'
import { deleteproductaction, putproductaction, setproductaction } from './Actions/ProductAction'



const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getuserdetails())
    dispatch(setproductaction())
    dispatch(putproductaction())
    dispatch(deleteproductaction())
    dispatch(deleteuseraction())



  }, [])

  // const {users}=useSelector((state)=> state.userReducer)

  // useEffect(() => {
  // //  dispatch(getuserdetails())
  // //  dispatch(setproductaction())
  // //  dispatch(putproductaction())
  // //  dispatch(deleteproductaction())
  //  users && dispatch(deleteuseraction())



  // },[users] )




  return (
    <div className='bg-[#003153] w-full h-screen  text-white'>
      <Navbar />

      <MainRoute />



    </div>
  )
}

export default App