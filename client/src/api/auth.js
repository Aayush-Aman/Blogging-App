import axios from 'axios'
const API_URL='http://localhost:4444/api/auth';

const api=axios.create({
 baseURL:API_URL
})

export const signup=(username,email,password)=>{
    return api.post(
        `/signup`,
        {username,email,password},
        {withCredentials:true}//cookies v sath jayengi 
    );
}
export const Login=(email,password)=>{
    return api.post(
        `/login`,
        {email,password},
        {withCredentials:true}
    )
}
export const me=()=>{
    return api.get(
        `/me`,
        {withCredentials:true}
    )
}
export const logout=()=>{
    return api.post(
        '/logout',
        {},
        {withCredentials:true}
    )
}
export const googleLogin=(token)=>{
    return api.post(
        '/googlelogin',
        {token},
        {withCredentials:true}
    )
}

