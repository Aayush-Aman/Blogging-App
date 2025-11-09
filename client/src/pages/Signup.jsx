import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../api/auth';
function Signup() {
    const [form,setForm]=useState({
        username:'',
        email:'',
        password:''
    })
    const navigate=useNavigate();
   const HandleChnage=(ev)=>{
    let property_val=ev.target.value;
    let property_name=ev.target.name;
    setForm((prevState)=>{
        return{
            ...prevState,
            [property_name]:property_val,
        }
    })
   }
   const HandleSubmit=async (ev)=>{
    ev.preventDefault();
    try{
        console.log(form);
        await signup(form.username,form.email,form.password);
        navigate('/dashboard')

    }
    catch(err){
        console.log("signup error",err);
        
    }
   }
    return ( 
        <div >
            <form onSubmit={HandleSubmit}>
                <input onChange={HandleChnage} name='username' value={form.username} type="text" placeholder='Enter Username' />
                <input onChange={HandleChnage} name='email' value={form.email} type="text" placeholder='Enter email' />
                <input onChange={HandleChnage} name='password' value={form.password} type="text" placeholder='Enter password' />
                <button type='Submit'>Signup</button>
            </form>
        </div>
     );
}

export default Signup;