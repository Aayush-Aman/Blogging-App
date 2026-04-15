import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { googleLogin, logout } from "../api/auth";
import { GoogleLogin } from "@react-oauth/google";
import { useDispatch } from "react-redux";
import {login,Logout} from "../store/loginSlice"
import { useSelector } from "react-redux";
function Navbar() {
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const isLoggedin=useSelector(
    (state)=>state.login.isLoggedin
  );
  async function handleLogout() {
    dispatch(Logout());
    await logout();
    navigate("/");
  }
  async function handleGoogleLogin(res){
    console.log(res);
    dispatch(login());
    await googleLogin(res.credential);
    navigate('/admin');
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo / App Name */}
        <h1
          onClick={() => navigate("/dashboard")}
          className="text-2xl font-semibold text-blue-600 cursor-pointer"
        >
          📝 MyBlog Admin
        </h1>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <Link to="/dashboard" className="hover:text-blue-600 transition">
            Dashboard
          </Link>
          <Link to="/admin" className="hover:text-blue-600 transition">
            Admin
          </Link>
          <Link to="/newpost" className="hover:text-blue-600 transition">
            New Post
          </Link>
          {!isLoggedin &&
          <Link to="/login" className="hover:text-blue-600 transition">
            Login
          </Link>
          }
          {!isLoggedin &&
          <Link to="/signup" className="hover:text-blue-600 transition">
            Signup
          </Link>
          }
        </div>
        {!isLoggedin &&
          <GoogleLogin
  onSuccess={handleGoogleLogin}
        />
        }
        {/* Logout or Profile Placeholder */}
        {isLoggedin && 
        <button
          onClick={handleLogout}
          className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
        }

        {/* Mobile Menu Button (Hamburger) */}
        <button
          className="md:hidden text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          onClick={() =>
            document.getElementById("mobile-menu").classList.toggle("hidden")
          }
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div id="mobile-menu" className="md:hidden hidden bg-gray-50 border-t">
        <div className="flex flex-col p-4 space-y-3 text-gray-700 font-medium">
          <Link to="/dashboard" className="hover:text-blue-600">
            Dashboard
          </Link>
          <Link to="/admin" className="hover:text-blue-600">
            Admin
          </Link>
          <Link to="/newpost" className="hover:text-blue-600">
            New Post
          </Link>
          <Link to="/login" className="hover:text-blue-600">
            Login
          </Link>
          <Link to="/signup" className="hover:text-blue-600">
            Signup
          </Link>

          <button
            onClick={handleLogout}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
