
import React, { useState } from "react";
import { motion } from "framer-motion";
import MapComponent from "../AddClientComponents/MapComponent"

import { ServerCrash } from "lucide-react";

const EditClientBillingAddress = ({data,setData,errors}) => {

  const [search,setSearch]=useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  console.log("serach00",search)

  const HandleSreachBtnClick=()=>{
    console.log("i am search btn")
    setSearch(true)
  }

  return (
    <>   
    <div className="w-full ">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5 }}
          className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5 "
      >
        {/* Name Field */}
        <div className="w- mb-1">
          <label className="block text-sm text-gray-600">Client Billing Address</label>
          <input
            type="text"
            name="client_billing_address"
             value={data?.client_billing_address || ""}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter Billing Address"
          />
           {errors.client_billing_address && <p className="text-xs text-red-500">{errors.client_billing_address}</p>}
           <div className="flex flex-row justify-center items-center mb-4 mt-2"><button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-2  rounded" onClick={()=>HandleSreachBtnClick()}>
  Search
</button>
</div>
        </div>

        {/* Billing City */}
         <div className="w-full flex flex-col sm:flex-row gap-4 mb-4   ">
          <div className="w-full sm:w-1/1">
            <label className="block text-sm text-gray-600">Billing City</label>
            <input
              type="text"
              name="billing_city"
               value={data?.billing_city || ""}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Billing City"
            />
            {errors.billing_city && <p className="text-xs text-red-500">{errors.billing_city}</p>}
          </div>
        </div>


      
      
          <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
       

         <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Billing State</label>
            <input
              type="text"
              name="billing_state"
              onChange={handleChange}
                value={data?.billing_state || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Billing State"
            />
           { errors.billing_state && <p className="text-xs text-red-500">{errors.billing_state}</p>}
          
        </div>
          <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Billing Pincode </label>
            <input
              type="text"
              name="billing_pincode"
              onChange={handleChange}
               value={data?.billing_pincode || ""}
              
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Billing Pin"
            />
          
        </div>
        
        
        </div>

                  
             <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
       

         <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Billing Address Latitude</label>
            <input
              type="text"
              name="billing_address_latitude"
              onChange={handleChange}
              value={data?.billing_address_latitude || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Latitude"
            />
          
        </div>
          <div className="w-full sm:w-1/2">
         <label className="block text-sm text-gray-600">Billing Address Longitude</label>
            <input
              type="text"
              name="billing_address_longitude"
              onChange={handleChange}
               value={data?.billing_address_longitude || ""}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Longitude"
            />
          
        </div>
        
        
        </div>
      </motion.div>
    </div>
      <div className="w-full h-[500px]  mt-5 bg-white pb-6 px-6 shadow-lg overflow-y-hidden rounded-lg">
        {
                     search && 

    <MapComponent
          key={data?.client_billing_address}
          address={data?.client_billing_address}
          data={data}
          setData={(updated) =>
            setData((prev) => ({ ...prev, ...updated }))
          }
          latKey="billing_address_latitude"
          lngKey="billing_address_longitude"
          addressKey="client_billing_address"
        />
        }
                        </div>
    </>
  );
};

export default EditClientBillingAddress;
