import React from 'react'
import { useState } from 'react'
const Login = () => {
  const [name, setname] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  return (
    <div className='flex w-full h-screen justify-center '>
      <form action="" className='flex flex-col gap-5 items-center mt-30 p-5' onSubmit={(e)=>{
        console.log("pressed :",{name,email,password});
        setname('')
        setemail('')
        setpassword('')
        e.preventDefault()
      }}>
        <input className='border rounded-full p-5 shadow-xl w-50 h-10' type="text" placeholder='Name' value={name} onChange={(e)=>{setname(e.target.value);
        }}/>
        <input className='border rounded-full p-5 shadow-xl w-50 h-10' type="text" placeholder='Email' value={email} onChange={(e)=>{setemail(e.target.value)}}/>
        <input className='border rounded-full p-5 shadow-xl w-50 h-10' type="password" placeholder='Password' value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
        <button className='w-50 h-10 bg-emerald-500 rounded-full border shadow-2xl hover:bg-emerald-600 text-white cursor-pointer'>Submit</button>
      </form>
    </div>
  )
}

export default Login