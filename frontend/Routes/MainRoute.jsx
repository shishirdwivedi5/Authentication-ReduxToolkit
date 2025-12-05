import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Admin/User/Home'
import Product from '../Pages/Admin/User/Product'
import Cart from '../Pages/Admin/User/Cart'
import Login from '../Pages/Admin/User/Login'
import Register from '../Pages/Admin/User/Register'
import CreateProduct from '../Pages/Admin/CreateProduct'
import ProductDetails from '../Pages/Admin/ProductDetails'
import UpdateProduct from './../Pages/Admin/UpdateProduct';
import UserInfo from '../Pages/Admin/UserInfo'
import PageNotFound from '../Pages/Admin/User/PageNotFound'

import { useSelector } from 'react-redux'


const MainRoute = () => {
    const { users } = useSelector((state) => state.userReducer)
    const loginuser = users && Object.keys(users).length > 0


    return (
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/product' element={<Product />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='*' element={<PageNotFound />} />
            {loginuser &&
                <>
                    <Route path='/cart' element={<Cart />} />
                    <Route path='/admin/createProduct' element={ <CreateProduct />} />
                    <Route path='/product/:id' element={<ProductDetails />} />
                    <Route path='/updateproduct/:id' element={<UpdateProduct />} />
                    <Route path='/user/userinfo' element={<UserInfo />} />
                </>
           }
        </Routes>
    )
}

export default MainRoute