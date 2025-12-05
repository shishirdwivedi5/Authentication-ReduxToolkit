import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API } from '../../../Api/Axios'
import { deleteproductaction } from '../../../src/Actions/ProductAction'
import InfiniteScroll from 'react-infinite-scroll-component'


const Product = () => {
  const [getData, setgetData] = useState([])
  const [hasMore, sethasMore] = useState(true)
  // const getData = useSelector((state) => state.productReducer.products) // res .innn 
  const users = useSelector((state) => state.userReducer.users)

  const dispatch = useDispatch()
  //    const {id}= useParams()
  //  const finddata =   getData?.find((e)=> e.id == id )
  //  const copidata = [...users]
  //  copidata.push(finddata)


  const fetchData = async () => {
    try {
      const { data } = await API.get(`/product?_start=${getData.length}&_limit=4`)
      console.log(data)
      if (data.length == 0) {
        sethasMore(false)
      } else {
        sethasMore(true)
        setgetData([...getData, ...data])
      }

    } catch (error) {

    }
  }

  useEffect(() => {
    fetchData()
  }, [])


  const del = (id) => {
    dispatch(deleteproductaction(id))

  }
  // const cartitem = (id)=>[
  //   dispatch( cardupdateaction(id))
  // ]





  return (

    <InfiniteScroll
      dataLength={getData.length} //This is important field to render the next data
      next={fetchData}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
      endMessage={
        <p style={{ textAlign: 'center', color: "black" }}>
          <b>Yay! You have seen it all</b>
        </p>
      }
    >
      <div className="w-full bg-[#003153] min-h-screen p-6">
        <h1 className="text-3xl font-bold mb-5">Our Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {getData.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[250px] object-center  object-cover rounded-lg "
              />

              <h2 className="font-semibold text-lg ">{item.title}</h2>

              <p className="text-gray-500 text-sm ">
                {item.category}
              </p>

              <p className="font-bold text-xl text-green-600 ">
                ₹{item.price}
              </p>

              <p className="text-sm text-gray-600">
                {item.discription}...
              </p>

              <button onClick={() => cartitem(id)} className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                Add to Cart
              </button>
              {users.isAdmin ?
                <>
                  <button className="more info mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    <Link to={`/product/${item.id}`}>More info </Link>
                  </button>
                  <button onClick={() => del(item.id)} className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700">
                    Delete
                  </button>
                </>

                : ""}

            </div>
          ))}
        </div>
      </div>

    </InfiniteScroll>
  );


}

export default Product