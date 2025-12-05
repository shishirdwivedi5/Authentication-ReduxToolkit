
import { useParams } from "react-router-dom"
import { API } from "../../Api/Axios"
import { lodeproduct } from "../Reducer/ProductSlice"


export const setproductaction = () => async (dispatch) => {
    try {
        const { data } = await API.get('/product')
        //    console.log(data)
        dispatch(lodeproduct(data))
    } catch (errro) {
        console.log(errro)
    }
}

export const postproductaction = (produstData) => async (dispatch) => {
    try {
        const res = await API.post("/product", produstData)
        dispatch(setproductaction())
    } catch (error) {
        console.log(error)
    }
}
export const putproductaction = (id, updateData) => async (dispatch) => {
    try {
         await API.put(`/product/${id}`, updateData)
        dispatch(setproductaction())
    } catch (error) {
        console.log(error)
    }
}

export const deleteproductaction = (id) => async (dispatch) => {
    try {
         await API.delete(`/product/${id}`)

        dispatch(setproductaction())
    } catch (error) {
        console.log(error)
    }
}


// export const  cardupdateaction = (id , ) => async (dispatch) => {
//     try {
//       await  API.put(`/user/${id}`)
//     } catch (error) {
//         console.log(error)
//     }
// }



