import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div>
     <section className="bg-gray-50 dark:bg-gray-900">
  <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" className="flex items-center mb-6 text-6xl font-bold text-gray-900 text-primary dark:text-white">
      TruCode
      </a>
      <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-lg xl:p-0 dark:bg-gray-800 bor border-primary">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Register to your account
              </h1>
              <form className="space-y-4 md:space-y-6" action="#">
              <div>
  <label for="name" className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white">Name</label>
  <input
    type="text"
    name="name"
    id="name"
    className="bg-gray-50 border border-gray-300 text-gray-900
           rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5"
    placeholder="Name"
    required
  />
</div>

<div>
  <label for="phone" className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white">Phone Number</label>
  <input
    type="tel"
    name="phone"
    id="phone"
    className="bg-gray-50 border border-gray-300 text-gray-900
           rounded-lg focus:ring-primary focus:border-primary block w-full p-2.5"
    placeholder="Phone Number"
    pattern="[0-9]{10}"
    required
  />
</div>
                  <div>
                      <label for="password" className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white">Password</label>
                      <input type="password" name="password" id="password" placeholder="Password" 
                      className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary 
                      focus:border-primary block w-full p-2.5 " required="" />
                  </div>


                  <div>
                      <label for="c_password" className="block mb-2 text-sm font-semibold text-gray-900 dark:text-white">Confirm Password</label>
                      <input type="c_password" name="password" id="password" placeholder="Password" 
                      className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary 
                      focus:border-primary block w-full p-2.5 " required="" />
                  </div>
                  <button type="submit" className="w-full text-white bg-primary hover:bg-primary
                   focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg
                    text-sm px-5 py-2.5 text-center dark:bg-primary dark:hover:bg-primary dark:focus:ring-primary">Register</button>
                  <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                     Have an account ? <Link to="/Login" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                     Login</Link>
                  </p>
              </form>
          </div>
      </div>
  </div>
</section>
    </div>
  )
}

export default Register
