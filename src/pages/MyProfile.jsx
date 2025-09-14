import React,{useState} from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userdata,setUserdata]=useState({
    name:"Hritik Roshan",
    image:assets.profile_pic,
    email:"roshna@gmail.com",
    Phone:    "1234567890",
    address:{
      line1:"square mountain street",
      line2:"Chengdu,China",
    },
    Gender:"Male",
    dob:"2004-02-29"
  });

  const [isEdit,setIsEdit]=useState(false)
  return (
    <div>
      <div className='flex flex-col gap-2'>
            <div className='flex gap-7'>
              <img className='w-40 h-40' src={userdata.image} alt="" />
              <img  className='w-40 h-40 cursor-pointer opacity-85 hover:opacity-100 hover:translate-y-[-10px] translate-all duration-500' src={assets.upload_area} alt="" />
            </div>

            <div>
              {
                isEdit?
                <input type='text' value={userdata.name} onChange={e=>setUserdata(prev=>({...prev,name:e.target.value}))}></input>:
                <p className='mt-4 font-bold text-4xl'>{userdata.name}</p>
              }
            </div>
            <hr className='w-60' />
            
            <div>
              <h1 className='font-bold mt-3 border-b-1 w-30'>Contact Info</h1>
              <p className='!text-gray-900'>Email:  {userdata.email}</p>
              {
                isEdit?<input type='text' value={userdata.Phone} onChange={e=>setUserdata(prev=>({...prev,Phone:e.target.value}))}></input>:
                <p className='!text-gray-900'>Phone:  {userdata.Phone}</p>
              }
              
            </div>
            <div className='flex flex-col gap-2 w-70'>
              <h1 className='font-bold mt-3 border-b-1 w-30'>Address</h1>
              {
                isEdit?
                <input type='text' value={userdata.address.line1} onChange={e=>setUserdata(prev=>({...prev,address:{...prev.address,line1:e.target.value}}))}></input>:
                <p className='!text-gray-900'>Street: {userdata.address.line1}</p>

              }
              {
                isEdit?
                <input type='text' value={userdata.address.line2} onChange={e=>setUserdata(prev=>({...prev,address:{...prev.address,line2:e.target.value}}))}></input>:
                <p className='!text-gray-900'>City: {userdata.address.line2}</p>
              }
             
              
              
            </div>
            
            <div className='flex flex-col  w-40'>
              <h1 className='font-bold mt-3 border-b-1 w-30'>Basic Info</h1>
              {
                isEdit?
                <select  className='mt-3' value={userdata.Gender} onChange={e=>setUserdata(prev=>({...prev,Gender:e.target.value}))}> 
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>:
                <p className='!text-gray-900'>Gender:   Male</p>
              }  

              {
                isEdit?
                <input className='mt-3' type="date" min='1920-01-01' max='2050-01-01' value={userdata.dob} onChange={e=>setUserdata(prev=>({...prev,dob:e.target.value}))} />:
                <p className='!text-gray-900'>BirthDay:  {userdata.dob}</p>
              }
              
              
            </div>
            
            <div className='mt-8 flex gap-10'>
              <button onClick={()=>{isEdit?setIsEdit(false):setIsEdit(true)}} className='border rounded-lg px-7 py-2 cursor-pointer hover:bg-primary hover:!text-white'>{isEdit?'Save Information':'Edit'}</button>
              <button className='border rounded-lg px-7 py-2 cursor-pointer hover:bg-red-700 hover:!text-white'>Delete Account</button>
            </div>
            
      </div>
    </div>
  )
}

export default MyProfile
