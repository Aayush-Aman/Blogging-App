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

