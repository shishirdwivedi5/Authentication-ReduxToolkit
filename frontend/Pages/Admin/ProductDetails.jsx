import React from 'react'
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import Product from './User/Product';


const ProductDetails = () => {
  const { id } = useParams()
  const products = useSelector((state) => state.productReducer.products)
  const product = products?.find((product) => product.id == id)

  return product ? (
    <div className="max-w-sm mx-auto mt-10  p-4 border rounded-xl shadow-md bg-white">

      <img
        src={product.image}

        className="w-full h-[250px] object-center  object-cover rounded-lg"
      />

      <h2 className="mt-3 text-xl font-bold text-gray-800">
        {product.title}
      </h2>

      <h3 className="text-lg mt-1 text-green-600 font-semibold">
        ₹ {product.price}
      </h3>

      <p className="text-sm mt-2 text-gray-600">
        {product.description}
      </p>

      <p className="mt-3 text-sm font-semibold text-gray-700">
        Category: <span className="text-gray-600">{product.category}</span>
      </p>
      <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
        <Link to={`/updateproduct/${id}`}>Update Product</Link>
      </button>
    </div>

  ) : <p>lodding</p>
}

export default ProductDetails