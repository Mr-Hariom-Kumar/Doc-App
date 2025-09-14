import React, { useState } from 'react'

const Login = () => {

  const [state,setState]=useState('sign up')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [name,setName]= useState('')

  const onSubmitHandler=async (event)=> {
    event.preventDefault()
  }

  return (
    <form className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-900 text-sm shadow-2xl '>
          <p className='text-2xl font-semibold'>{state==='sign up'?'Create an account':'Login'}</p>
          <p>Please {state==='sign up'?'sign up':'login'} here to book an appointment</p>
          
          {
              state=== "sign up" && 
              <div className='w-full'>
                <p>Full name</p>
                <input className='border border-zinc-700 rounded w-full p-2 mt-1' type="text" onChange={(e)=>setName(e.target.value)} value={name} required/>
               </div>
          }

          
          <div className='w-full'>
            <p>Email</p>
            <input className='border border-zinc-700 rounded w-full p-2 mt-1' type="email" onChange={(e)=>setName(e.target.value)} value={email} required/>
          </div>

          <div className='w-full'>
            <p>Password</p>
            <input className='border border-zinc-700 rounded w-full p-2 mt-1' type="text" onChange={(e)=>setName(e.target.value)} value={password} required/>
          </div>
          <button className='bg-primary text-white w-full py-2 rounded-md text-base'>{state==='sign up'?'Create an account':'Login'}</button>
          {
            state==='sign up'?
            <p>Already have an account?<span onClick={()=>setState('login')} className='text-blue-700 cursor-pointer'>Login here </span></p>:
            <p>Create an new account?<span onClick={()=>setState('sign up')} className='text-blue-700 cursor-pointer'>click here</span></p>
          }
      </div>
    </form>
    
  )
}

export default Login
