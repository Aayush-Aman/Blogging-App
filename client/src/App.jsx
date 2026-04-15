import React, { useEffect } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Log_in from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import NewPost from './pages/NewPost';
import AdminPortal from './pages/AdminPortal';
import EditPost from './pages/EditPost';
import Navbar from './components/Navbar';
import {me} from '../src/api/auth'
import Aman from './pages/Aman';
import { useDispatch } from 'react-redux';
import {login} from "./store/loginSlice"
function App() {
  const navigate=useNavigate();
  const dispatch=useDispatch();
  useEffect(()=>{
    async function fetchUser(){
      try{
      
        const user=await me();
        console.log(user);
        if(user.data.authenticated){
          dispatch(login());
        }
     
      }
      catch(err){
          navigate('/login');
        console.log("user not logged in");
      }
    }
    fetchUser();
  },[])
 

  return ( 
  
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Signup/>}/>
        <Route path='/aman' element={<Aman/>}/>
        <Route path='/login' element={<Log_in/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/admin' element={<AdminPortal/>}/>
        <Route path='/newpost' element={<NewPost/>}/>
        <Route path='/editpost/:id' element={<EditPost/>}/>
      </Routes>
    </div>
   );
}
 
export default App;