import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {
  const {doctors} =useContext(AppContext)
  return (
    <div>
        <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My Appointments</p>
        <div>
          {
            doctors.slice(0,3).map((item,index)=>(
              <div className='grid grid-col-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
                <div>
                  <img className='w-32 bg-indigo-50' src={item.image} alt="" />
                </div>
                <div className='flex-1 text-sm text-zinc-600'>
                  <p className='text-neutral-800 font-semibold'>{item.name}</p>
                  <p>{item.speciality}</p>
                  <p className='text-zinc-700 font-medium mt-1'>Address</p>
                  <p className='text-xs'>{item.address.line1}</p>
                  <p className='text-xs'>{item.address.line2}</p>
                  <p className=''><span className='font-medium'>Date & Time:</span> 25 july 2025 | 8:30pm</p>
                </div>
                <div></div>
                <div className='flex flex-col gap-2 justify-end'>
                  <button className='text-sm text-primary text-center sm:min-w-48 py-2 border rounded-lg cursor-pointer hover:bg-primary hover:text-white'>Pay Online</button>
                  <button className='text-sm text-primary text-center sm:min-w-48 py-2 border rounded-lg cursor-pointer hover:bg-red-700 hover:text-white'>Cancel Appointment</button>
                </div>

              </div>

            ))
          }
        </div>
    </div>
  )
}

export default MyAppointments
