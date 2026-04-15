import React, { useState } from 'react';
import { Login } from '../api/auth';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {login} from "../store/loginSlice"
function Log_in() {
  const dispatch=useDispatch()
  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const form_val = e.target.value;
    const form_name = e.target.name;
    setForm((prevState) => ({
      ...prevState,
      [form_name]: form_val,
    }));
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    try {
      dispatch(login());
      console.log(form);
      await Login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      console.log('login error', err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          🔐 Login to Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            onChange={handleChange}
            name="email"
            value={form.email}
            placeholder="Enter Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />

          <input
            type="password"
            onChange={handleChange}
            name="password"
            value={form.password}
            placeholder="Enter Password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-all duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-6 text-center">
          Don’t have an account?{' '}
          <span
            onClick={() => navigate('/signup')}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Sign up here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Log_in;
