import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'





const Navbar = () => {




  const user = useSelector((state) => state.userReducer.users)


  const isLoggedIn = user && Object.keys(user).length > 0   // user exist? chatgpt
  const isAdmin = isLoggedIn && user.isAdmin               // admin check  chatgpt



  return (
    <>
      <div className='flex justify-between items-center gap-5 px-20 py-5  '>

        <div>
          {isLoggedIn && (
            <p>
              welcome: <span className='text-yellow-400'>{user.userName}</span>
            </p>
          )}
        </div>

        <div className='flex gap-5'>
          <NavLink to='/'>Home</NavLink>
          <NavLink to='/product'>Product</NavLink>
          

          {/* Admin Show */}
          {isAdmin && (
            <NavLink to='/admin/createProduct'>Create Product</NavLink>
          )}

          {/* Login Show if user NOT logged in */}
          {!isLoggedIn && (
            <NavLink to='/login'>Login</NavLink>
          )}

          {/* User Page Show only when logged in */}
          {isLoggedIn && (
            <>
            <NavLink to='/user/userinfo'>User</NavLink>
            <NavLink to='/cart'>Cart</NavLink>
            </>
          )}
          
        </div>

      </div>
    </>
  )

}

export default Navbar