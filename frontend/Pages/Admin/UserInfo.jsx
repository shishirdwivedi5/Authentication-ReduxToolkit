import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteuseraction, loginoutuseraction } from '../../src/Actions/UserAction';

const UserInfo = () => {
  const user = useSelector((state) => state.userReducer.users)
  console.log(user)
  const dispatch = useDispatch()
  const nevigate = useNavigate()
  const logout = () => {
    dispatch(loginoutuseraction())
    nevigate("/login")
    window.location.reload();

  }



  const deleteuser = (id) => {

    dispatch(deleteuseraction(id));
    dispatch(loginoutuseraction())
    nevigate("/register");
    window.location.reload()
  }






  return user ? (
    <div className="min-h-screen bg-black text-white flex justify-center p-10">
      <div className="w-full max-w-4xl">

        {/* Top Section */}
        <div className="flex items-center gap-6">

          {/* Profile Image */}
          <img
            src={user.image}   // <-- Change to your image path
            alt=""
            className="w-28 h-28 rounded-full object-cover border-2 border-green-400"
          />

          <div>
            <h1 className="text-3xl font-semibold">{user.userName}</h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
        </div>

        {/* Form */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* USERNAME */}
          <div>
            <label className="text-sm text-gray-300">Username</label>
            <input
              type="text"
              value={user.userName}
              readOnly
              className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-300">Password</label>
            <input
              type="password"
              value={user.password}
              readOnly
              className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm text-gray-300">Phone Number</label>
            <input

              type="text"
              value={user.number}
              readOnly
              className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
            />
          </div>


          {/* <div>
          <label className="text-sm text-gray-300">City</label>
          <input
            type="text"
            value="Satna"
            readOnly
            className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
          />
        </div>

        
        <div>
          <label className="text-sm text-gray-300">Occupation</label>
          <select
            className="w-full mt-1 bg-neutral-900 border border-neutral-700 p-3 rounded-md"
          >
            <option>Student</option>
            <option>Developer</option>
            <option>Business</option>
          </select>
        </div> */}

        </div>

        {/* LOGOUT */}
        <button
          onClick={() => logout()}
          className="mt-10 bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-md text-white"
        >
          Logout →
        </button>

        <button
          onClick={() => deleteuser(user.id)}
          className="mt-10 ml-5 bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-md text-white"
        >
          Delete user →
        </button>
      </div>
    </div>
  ) : "loding "

}

export default UserInfo