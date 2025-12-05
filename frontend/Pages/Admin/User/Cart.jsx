import React from 'react'
import { useSelector } from 'react-redux'

const Cart = () => {
 const items = useSelector((state) =>  state.productReducer.products)

  return (
<div className="min-h-screen bg-gray-900 text-white p-6">
<h1 className="text-3xl font-bold mb-6">Your Cart</h1>


<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{items.length === 0 ? (
<p className="text-gray-400 text-lg">Your cart is empty 🛒</p>
) : (
items.map((item) => (
<div
key={item.id}
className="flex items-center bg-white/5 border border-white/10 rounded-xl p-4 gap-4 shadow-md"
>
<img
src={item.image}
alt={item.title}
className="w-28 h-28 object-cover rounded-lg"
/>


<div className="flex-1">
<h2 className="text-lg font-semibold">{item.title}</h2>
<p className="text-gray-400 text-sm">ID: {item.id}</p>
<p className="text-xl font-bold mt-1">₹{item.price}</p>
</div>


<button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium">
Remove
</button>
</div>
))
)}
</div>


{items.length > 0 && (
<div className="mt-10 p-6 bg-white/5 border border-white/10 rounded-xl max-w-md">
<h2 className="text-xl font-bold mb-4">Order Summary</h2>


<div className="flex justify-between text-lg">
<span>Total Items:</span>
<span>{items.length}</span>
</div>


<div className="flex justify-between text-lg mt-2">
<span>Total Price:</span>
<span>
₹{
items.reduce((total, item) => total + item.price, 0)
}
</span>
</div>


<button className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold text-lg">
Checkout
</button>
</div>
)}
</div>
)
}

export default Cart