// import React from 'react'

// const EditBasicClientInfo = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default EditBasicClientInfo

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EditBasicClientInfo = ({data,setData, errors}) => {

 const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === "poc_mobile_number") {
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

  console.log("-------------->>",data?.amc_status)
   

  return (
    <div className="w-full ">

      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5 }}
        className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 "
      >
        {/* Name Field */}
        <div className="w- mb-4">
          <label className="block text-sm text-gray-600">Company Name</label>
          <input
            type="text"
            name="client_name"
            onChange={handleChange}
            value={data?.client_name|| ""}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter client name"
          />
          {errors.client_name && <p className="text-xs text-red-500">{errors.client_name}</p>}
        </div>

        {/* PAN Number */}
        <div className="w-full flex flex-col sm:flex-row gap-4 mb-4   ">
          <div className="w-full sm:w-1/1">
            <label className="block text-sm text-gray-600">GST Number</label>
            <input
              type="text"
              name="gst_no"
              value={data?.gst_no || ""}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter GST number"
            />
          </div>
        </div>

      
         
          <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
       

         <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">PAN Number</label>
            <input
              type="text"
              name="pan_no"
              value={data?.pan_no || ""}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter PAN number"
            />
          
        </div>
          <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">AMC Status</label>
<select
  name="amc_status"
  onChange={handleChange}
     value={data?.amc_status|| ""}
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
>
  <option value="">Select AMC status</option>
  <option value="life_time_free">Life Time Free</option>
  <option value="regular">Regular</option>
</select>
 {errors.amc_status && <p className="text-xs text-red-500">{errors.amc_status}</p>}

            
        </div>
        
        
        </div>

            <div className="w-full sm:w-1/1">
         <label className="block text-sm text-gray-600">Owner Name  </label>
            <input
              type="text"
              name="poc_name"
          
              onChange={handleChange}
               value={data?.poc_name|| ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="POC Name"
            />
            {errors.poc_name && <p className="text-xs text-red-500">{errors.poc_name}</p>}
          
        </div>          
             <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
       

         <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Owner Email</label>
            <input
              type="text"
              name="poc_email"
              value={data?.poc_email || ""}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="POC Email"
            />
            {errors.poc_email && <p className="text-xs text-red-500">{errors.poc_email}</p>}
          
        </div>

          <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Owner Mobile Number</label>
           <input
  type="text"
  name="poc_mobile_number"
  value={data?.poc_mobile_number || ""}
  onChange={handleChange}
  className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Mobile number"
  maxLength={10}
  pattern="\d*"
  inputMode="numeric"
/>


            {errors.poc_mobile_number && <p className="text-xs text-red-500">{errors.poc_mobile_number}</p>}
          
        </div>
        
        
        </div>
      </motion.div>
    </div>
  );
};

export default EditBasicClientInfo
