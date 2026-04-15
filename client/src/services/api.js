import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:4444/api',
    prepareHeaders:(Headers,{getState})=>{
        //cookies sent automatically
        return Headers;
    },
    credentials:'include',
  }),
  tagTypes: ['Posts','User'],
  endpoints: (builder) => ({
    fetchPosts:builder.query({
        query:()=>'/posts',
        providesTags:['Posts'],
    }),
    createPost:builder.mutation({
        query:(formData)=>({url:'/posts',method:"post",body:formData}),
        invalidatesTags:['Posts'],
    }),
    getPostById:builder.query({
      query:(id)=>`/getpostbyid/${id}`,
      providesTags:['Posts'],
    }),
    EditPost:builder.mutation({
      query:({id,...post})=>({
        url:`posts/editpost/${id}`,
        method:'PUT',
        body:post,
      }),
      invalidatesTags:['Posts'], 
    }),
    DeletePost:builder.mutation({
      query:(id)=>({
        url:`/posts/deletepost/${id}`,
        method:'DELETE'
      }),
      invalidatesTags:['Posts']
    })
    
  }),
})
export const{
    useFetchPostsQuery,
    useCreatePostMutation,
    useGetPostByIdQuery,
    useEditPostMutation,
    useDeletePostMutation,
}=api