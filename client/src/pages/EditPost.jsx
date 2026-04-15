import React, { useEffect, useState } from 'react';
import { useEditPostMutation, useGetPostByIdQuery } from '../services/api';
import { useNavigate, useParams } from 'react-router-dom';

function EditPost() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [Edit] = useEditPostMutation();
  const { data, isLoading, isError } = useGetPostByIdQuery(id);

  const [form, setForm] = useState({
    title: '',
    content: '',
  });

  useEffect(() => {
    if (data) {
      setForm({
        title: data.title,
        content: data.content,
      });
    }
  }, [data]);

  function handleChange(ev) {
    const { name, value } = ev.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    try {
      await Edit({ id, title: form.title, content: form.content }).unwrap();
      navigate('/admin');
    } catch (err) {
      console.log(err);
    }
  }

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 text-lg">
        Loading post...
      </div>
    );
  if (isError)
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-lg">
        Failed to load post
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          ✏️ Edit Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="Enter updated title"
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
              placeholder="Update your post content here..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              required
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-4 rounded-lg transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-5 rounded-lg transition-all duration-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPost;
