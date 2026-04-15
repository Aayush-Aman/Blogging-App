import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreatePostMutation } from '../services/api';

function NewPost() {
  const navigate = useNavigate();
  const [Img,setImg]=useState(null);
  const [createPost,{
    data:createdPost,
    isLoading,
    isError,
    error,
    isSuccess
  }] = useCreatePostMutation();

  const [form, setForm] = useState({
    title: '',
    content: '',
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }
  function handleImg(e){
    const tempImg=e.target.files[0];
    // console.log(tempImg)
    setImg(tempImg);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData= new FormData();
    formData.append("title",form.title);
    formData.append("content",form.content);
    formData.append("image",Img);
    try {
      await createPost(formData).unwrap();
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          📝 Create New Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5" >
          {/* Title Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="title">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter post title"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          {/* Content Input */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="content">
              Content
            </label>
            <textarea
              id="content"
              name="content"
              rows="6"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your content here..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              required
            ></textarea>
          </div>
          <div>
            <input type="file" name="" id="" className='border-gray-300 bg-gray-500' onChange={handleImg}/>
          </div>

          {/* Submit Button */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded-lg transition-all duration-200"
            >
              {isLoading ? "creating ":"Create post"}
  
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewPost;
