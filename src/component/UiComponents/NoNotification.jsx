import React from 'react'
import Emptybell from "../../assets/Emptybell.jpg"
const NoNotification = () => {
  return (
    <div className=''>
       
    <div className="max-w-md mx-auto mt-10 px-6   ">
  <div className=" p-6 flex flex-col items-center justify-center text-center mb-5">
    <img src={Emptybell} alt="" className='h-15 w-15' />
      {/* <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 00-4 0v.341C8.67 6.165 7 8.388 7 11v3.159c0 .538-.214 1.055-.595 1.436L5 17h5m0 0v1a3 3 0 006 0v-1m-6 0h6"
      /> */}
     
    <h2 className="text-lg font-semibold text-gray-700 mb-1">No Notifications</h2>
    <p className="text-sm text-gray-500">You're all caught up! Check back later for updates.</p>
  </div>
</div>
 </div>
      
     
  )
}

export default NoNotification
