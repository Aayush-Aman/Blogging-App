import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetchPostsQuery,useDeletePostMutation } from '../services/api';

function AdminPortal() {
  const { data, isLoading, isError } = useFetchPostsQuery();
    const [deleteapi]=useDeletePostMutation();
  const navigate = useNavigate();

  const handleEdit = (id) => {
    navigate(`/editpost/${id}`);
  };

  const handleDelete = async(id) => {
    // Add delete logic here (mutation or API call)
    try{
    await deleteapi(id).unwrap();
    alert(`Deleted post with id: ${id}`);
    }
    catch(err){
        console.log(err);
    }
  };

  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500 text-lg font-medium">
        Failed to load posts.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-5">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-gray-800">Admin Portal</h1>
          <button
            onClick={() => navigate('/newpost')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200"
          >
            + New Post
          </button>
        </div>

        {/* Posts List */}
        {isLoading ? (
          <div className="text-center text-gray-500 py-10 text-lg animate-pulse">
            Loading posts...
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {data && data.length > 0 ? (
              data.map((p) => (
                <li
                  key={p.id}
                  className="flex justify-between items-center py-3 px-3 hover:bg-gray-100 rounded-md transition duration-150"
                >
                  <div>
                    <h2 className="text-lg font-medium text-gray-700">{p.title}</h2>
                    <p className="text-sm text-gray-500">
                      {p.content?.slice(0, 60) || 'No description available.'}
                    </p>
                  </div>
                  <img src={p.image} alt="No image"className="w-24 h-24 object-cover rounded-lg border border-gray-200 shadow-sm"/>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(p.id)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1.5 rounded-md text-sm font-medium transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-md text-sm font-medium transition"
                    >
                      Delete
                    </button>
                  </div>
                

                </li>
              ))
            ) : (
              <div className="text-center text-gray-500 py-10">No posts available.</div>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AdminPortal;
