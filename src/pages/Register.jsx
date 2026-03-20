import React, { useState } from 'react'
import RegisterImage from '../assets/Register.jpg'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


const Register = () => {

  const  [name, setName] = useState('')
  const  [email, setEmail] = useState('')
  const  [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    console.log("Registering User....")
    // console.log(`Name : ${name}`)
    // console.log(`Email : ${email}`)
    // console.log(`Password : ${password}`)
    setTimeout(()=> {
      toast.success("Registration SuccessFully")
      navigate('/login')
    }, 500)
  }

  return (
    <div className='h-screen flex bg-cover bg-center-flex justify-center items-center' style={{backgroundImage: `url(${RegisterImage})`}}>
        <div className= 'bg-white/95 p-8 rounded-3xl w-full max-w-md text-black justify-center items-center'>
        <h2 className='text-3xl font-bold text-center mb-6'>Register</h2>
        <form className='flex flex-col gap-2' onSubmit={handleRegister}>
            <input type="text" placeholder='Enter Name' className='border p-2 rounded-md' value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder='Enter Email' className='border p-2 rounded-md' value={email} onChange={(e) => setEmail(e.target.value)}/>
            <input type="password" placeholder='Enter Password' className='border p-2 rounded-md' value={password} onChange={(e)=> setPassword(e.target.value)} />
            <button className='bg-red-500 p-2 rounded hover:bg-red-600 mt-4 text-white'>Register</button>
        </form>
        <p className='text-sm font-semibold text-slate-700 mt-6'>Already have an Account? &nbsp; <Link className='hover:text-blue-700 text-blue-600' to={'/login'}>Login</Link></p>
        </div>
    </div>
  )
}

export default Register