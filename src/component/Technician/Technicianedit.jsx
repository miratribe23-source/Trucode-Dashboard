import { MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { Button, Input, Typography } from '@material-tailwind/react'
import React from 'react'
import { Link } from 'react-router-dom'

const Technicianedit = () => {
  return (
     <div className=''>
           <div className='flex flex-row-reverse justify-between items-center pt-0 pb-5'>
       <div className="flex justify-end pb-0">
       <Link to="/technician">
       <Button className="flex gap-3 items-center bg-primary" size="sm">
              Back
                   </Button>
       </Link>
       </div>
   <div className='px-6'>

            <Typography variant="h4" color="blue-gray">
        Edit technician
            </Typography>

          </div>
       </div>
         <div className="p-4 space-y-2 max-w-lg bg-white rounded-lg shadow-lg">
           <form className="px-6 pt-1 pb-5 max-w-xl bg-white rounded-lg">
         <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Full name</label>
        <input
          type="text"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your full name"
        />
      </div>
      {/* Email Input */}
      <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Email</label>
        <input
          type="email"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your email"
        />
      </div>
      <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Technician area pin-code</label>
        <input
          type="text"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your full name"
        />
      </div>
      {/* Phone Number Input */}
      <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Mobile Number</label>
        <input
          type="tel"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your phone number"
        />
      {/* Password Input */}
      <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Password</label>
        <input
          type="password"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your password"
        />
      </div>

            <div className="mb-5">
        <label className="block mb-2 text-md text-slate-600">Confirm Password</label>

        <input
          type="c_password"
          className="px-3 py-2 w-full text-sm bg-transparent rounded-md border shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 text-slate-700 border-slate-200 focus:outline-none focus:border-slate-400 hover:border-slate-300 focus:shadow"
          placeholder="Enter your password"
        />

      </div>
      </div>
<Link to="/technician/technicianadd">
<Button className="flex gap-3 items-center bg-primary" size="sm">
           Edit Technician
            </Button>
</Link>
       </form>
       </div>
       </div>
)
}
export default Technicianedit
