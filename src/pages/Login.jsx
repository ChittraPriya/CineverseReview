import React, { useState } from 'react'
import loginImage from '../assets/login.jpg'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
 
 
  
const Login = () => {

   const  [email, setEmail] = useState('');
  const  [password, setPassword] = useState('')
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login SuccessFully")
    
    setTimeout(()=> {
      toast.success('Login Successfull')
      navigate('/dashboard')
    },500)
  }

  return (
    <div className='h-screen flex bg-cover bg-center-flex justify-center items-center' style={{backgroundImage: `url(${loginImage})`}}>
        <div className= 'bg-white/95 p-8 rounded-3xl w-full max-w-md text-black justify-center items-center'>
        <h2 className='text-3xl font-bold text-center mb-6'>Login</h2>
        <form className='flex flex-col gap-2' onSubmit={handleLogin}>
            <input type="email" placeholder='Enter Email' className='border p-2 rounded-md' value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder='Enter Password' className='border p-2 rounded-md' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className='bg-red-500 p-2 rounded hover:bg-red-600 mt-4 text-white'>Login</button>
        </form>
        <p className='text-sm font-semibold text-slate-700 mt-6'>Create an Account? &nbsp; <Link className='hover:text-blue-700 text-blue-600' to={'/register'}>Register</Link></p>
        </div>
    </div>
  )
}

export default Login