import axios from "axios";

const api=axios.create({
    baseURL:'http://localhost:4444/api/posts',
    withCredentials:true
})
export const fetchPosts=()=>{
    return api.get(
        '/'
    )
}
export const createPost=(posts)=>{
    return api.post(
        '/',
        posts
    )
}