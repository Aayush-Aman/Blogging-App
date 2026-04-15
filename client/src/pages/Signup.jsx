import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../api/auth';
import { useDispatch } from 'react-redux';
import {login} from "../store/loginSlice"
function Signup() {
    const dispatch=useDispatch();
    const [form, setForm] = useState({
        username: '',
        email: '',
        password: ''
    });
    const navigate = useNavigate();

    const HandleChnage = (ev) => {
        let property_val = ev.target.value;
        let property_name = ev.target.name;
        setForm((prevState) => {
            return {
                ...prevState,
                [property_name]: property_val,
            };
        });
    };

    const HandleSubmit = async (ev) => {
        ev.preventDefault();
        try {
            dispatch(login())
            console.log(form);
            await signup(form.username, form.email, form.password);
            navigate('/dashboard');
        } catch (err) {
            console.log("signup error", err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                    🧾 Create Your Account
                </h2>

                <form onSubmit={HandleSubmit} className="space-y-5">
                    <input
                        onChange={HandleChnage}
                        name="username"
                        value={form.username}
                        type="text"
                        placeholder="Enter Username"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        onChange={HandleChnage}
                        name="email"
                        value={form.email}
                        type="email"
                        placeholder="Enter Email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <input
                        onChange={HandleChnage}
                        name="password"
                        value={form.password}
                        type="password"
                        placeholder="Enter Password"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />

                    <button
                        type="Submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-all duration-200"
                    >
                        Signup
                    </button>
                </form>

                <p className="text-sm text-gray-600 mt-6 text-center">
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate('/login')}
                        className="text-blue-600 hover:underline cursor-pointer"
                    >
                        Login here
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Signup;
