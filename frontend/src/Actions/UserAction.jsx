
import { API } from "../../Api/Axios"
import { lodeuser } from "../Reducer/UserSlice"

export const getuserdetails = () => (dispatch) => {
    try {
        const res = JSON.parse(localStorage.getItem('users'));
        console.log(res)
        dispatch(lodeuser(res));

    } catch (error) {
        console.log('user not log in');
    }
};


export const loginoutuseraction = () => (dispatch) => {
    try {
        localStorage.setItem('users', '')
        dispatch(getuserdetails())
    } catch (error) {
        console.log(error)
    }
}


export const loginuseraction = (user) => async (dispatch) => {
    try {
        const responce = await API.get(`/user?email=${user.email}&password=${user.password}`)
        localStorage.setItem('users', JSON.stringify(responce.data[0] || ''))
        dispatch(getuserdetails())
    } catch (error) {
        console.log(error)
    }
}

export const postuseraction = (user) => async (dispatch) => {    // this is a peocess of create a action 

    try {
        const res = await API.post('/user', user)


    } catch (error) {
        console.log(error)
    }

}

export const deleteuseraction = (id) => async (dispatch) => {    // this is a peocess of create a action 

    try {
        const { data } = await API.delete(`/user/${id}`)


        dispatch(getuserdetails())
        console.log(data)
    } catch (error) {
        console.log(error)
    }

}