// import React from 'react'

// export const EditPurchaseManagerAndClientAdmin = () => {
//   return (
//     <div>EditPurchaseManagerAndClientAdmin</div>
//   )
// }

 

 
 
import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";

const EditPurchaseManagerAndClientAdmin = ({data,setData,errors}) => {
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
  const { name, value } = e.target;
   if (name === "purchase_manager_mobile" || name === "admin_mobile_number")
 {
    const onlyNums = value.replace(/\D/g, ''); // remove non-numeric chars

    if (onlyNums.length <= 10) {
      setData((prevData) => ({
        ...prevData,
        [name]: onlyNums, // use onlyNums instead of original value
      }));
    }
  } else {
    // for other fields, update normally
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }
};

  return (
    <div className=" w-full ">  
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); p-3   "
        style={{ boxShadow: '0 1px 4px rgba(0, 0, 0, 0.16)' }}
      >
        {/* Name Field */}
        <div className="w- mb-4 justify-center items-center  ">
          <label className="block text-sm text-gray-600">Purchase Manager Name</label>
          <input
            type="text"
            name="purchase_manager_name"
            onChange={handleChange}
             value={data?.purchase_manager_name|| ""}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter Purchase Manager Name"
          />
           {errors.purchase_manager_name && <p className="text-xs text-red-500">{errors.purchase_manager_name}</p>}
        </div>
    
      
         
                   <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
                  <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
          <div className="w-full sm:w-1/2">
            <label className="block text-sm text-gray-600">Purchase manager email</label>
            <input
              type="text"
              name="purchase_manager_email"
              onChange={handleChange}
                value={data?.purchase_manager_email|| ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Purchase Manager Email"
            />
                       {errors.purchase_manager_email && <p className="text-xs text-red-500">{errors.purchase_manager_email}</p>}

          </div>
           <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Purchase Manger Mobile</label>
            <input
              type="text"
              name="purchase_manager_mobile"
              onChange={handleChange}
               value={data?.purchase_manager_mobile || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Purchase Manager Mobile "
               maxLength={10}
              pattern="\d*"
               inputMode="numeric"
            />
           {errors.purchase_manager_mobile && <p className="text-xs text-red-500">{errors.purchase_manager_mobile}</p>}
        </div>
          
        </div>
        </div>
             


 <div className="w- mb-4 ">
          <label className="block text-sm text-gray-600">Client Admin Name</label>
          <input
            type="text"
            name="client_admin"
            onChange={handleChange}
               value={data?.client_admin|| ""}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter client Admin Name"
          />
           {errors.client_admin && <p className="text-xs text-red-500">{errors.client_admin}</p>}
        </div>

             <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
                  <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
          <div className="w-full sm:w-1/2">
            <label className="block text-sm text-gray-600">Client Admin email</label>
            <input
              type="text"
              name="admin_email"
              onChange={handleChange}
                value={data?.admin_email|| ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Client Admin Email"
            />

            
             {errors.admin_email && <p className="text-xs text-red-500">{errors.admin_email}</p>}
          </div>
           <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Client Admin Mobile</label>
            <input
              type="text"
              name="admin_mobile_number"
              onChange={handleChange}
                value={data?.admin_mobile_number || ""}

              
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Client Admin Mobile  "
               maxLength={10}
              pattern="\d*"
              inputMode="numeric"
            />
            {errors.admin_mobile_number && <p className="text-xs text-red-500">{errors.admin_mobile_number}</p>}
        </div>
          
        </div>
        </div>

        <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
          <div className="w-full sm:w-1/2">
  <label className="block text-sm text-gray-600">
    Password <span className="text-red-500">*</span>
  </label>

  {/* Wrapper for input and eye icon */}
  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      placeholder="Enter password"
      name="password"
      onChange={handleChange}
      value={data?.password}
      required
    />
     {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
    <button
      type="button"
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      onClick={() => setShowPassword(!showPassword)}
    >
      {showPassword ? <FaRegEyeSlash /> : <IoEye />}
    </button>
  </div>

   
</div>

           <div className="w-full sm:w-1/2">
  <label className="block text-sm text-gray-600">
    Confirm Password <span className="text-red-500">*</span>
  </label>

  <div className="relative">
    <input
      type={showConfirmPassword ? "text" : "password"}
      name="password_confirmation"
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
      placeholder="Confirm password"
      onChange={handleChange}
      value={data?.password_confirmation || ""}
      required
    />
{errors?.password_confirmation && (
    <p className="text-xs text-red-500">{errors?.password_confirmation}</p>
  )}
    <button
      type="button"
      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    >
      {showConfirmPassword ? <FaRegEyeSlash /> : <IoEye />}
    </button>
  </div>

  
</div>

        </div>
        
      </motion.div>
    </div>
  );
};

export default EditPurchaseManagerAndClientAdmin;
