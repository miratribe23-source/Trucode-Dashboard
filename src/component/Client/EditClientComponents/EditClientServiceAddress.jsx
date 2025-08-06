 
 
 
import React, { useState } from "react";
import { motion } from "framer-motion";
import MapComponent from "../AddClientComponents/MapComponent"

const EditClientServiceAddress = ({data,setData,errors}) => {
const [search,setSearch]=useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
 const HandleSreachBtnClick=()=>{
    console.log("i am search btn")
    setSearch(true)
  }

  return (
    <>
    <div className="w-full">
      <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
                className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 "
            >
              {/* Name Field */}
              <div className="w- mb-4">
                <label className="block text-sm text-gray-600">Client Service  Address</label>
                <input
                  type="text"
                  name="client_service_address"
                  onChange={handleChange}
                  value={data?.client_service_address || ""}

                  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Enter Billing Address"
                />
                 <div className="flex flex-row justify-center items-center mb-4 mt-2"><button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-2  rounded" onClick={()=>HandleSreachBtnClick()}>
  Search
</button>
</div>
                {errors.client_service_address && <p className="text-xs text-red-500">{errors.client_service_address}</p>}
              </div>
      
              {/* Billing City */}
               <div className="w-full flex flex-col sm:flex-row gap-4 mb-4   ">
                <div className="w-full sm:w-1/1">
                  <label className="block text-sm text-gray-600">Service City</label>
                  <input
                    type="text"
                    name="service_city"
                    onChange={handleChange}
                      value={data?.service_city || ""}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter Billing City"
                  />
                   {errors.service_city && <p className="text-xs text-red-500">{errors.service_city}</p>}
                </div>
              </div>
      
      
            
            
                <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
             
      
               <div className="w-full sm:w-1/2">
               <label className="block text-sm text-gray-600">Service State</label>
                  <input
                    type="text"
                    name="service_state"
                    onChange={handleChange}
                     value={data?.service_state || ""}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Billing City"
                  />
                   {errors.service_state && <p className="text-xs text-red-500">{errors.service_state}</p>}
                
              </div>
                <div className="w-full sm:w-1/2">
               <label className="block text-sm text-gray-600">Service Pincode </label>
                  <input
                    type="text"
                    name="service_pincode"
                    onChange={handleChange}
                     value={data?.service_pincode|| ""}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter Billing Pin"
                  />
                
              </div>
              
              
              </div>
      
                        
                   <div className="w-full flex flex-col sm:flex-row gap-4 mb-4 ">
             
      
               <div className="w-full sm:w-1/2">
               <label className="block text-sm text-gray-600">Service Address Latitude</label>
                  <input
                    type="text"
                    name="service_address_latitude"
                    onChange={handleChange}
                    value={data?.service_address_latitude|| ""}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter Latitude"
                  />
                
              </div>
                <div className="w-full sm:w-1/2">
               <label className="block text-sm text-gray-600">Service Address Longitude</label>
                  <input
                    type="text"
                    name="service_address_longitude"
                    onChange={handleChange}
                      value={data?.service_address_longitude|| ""}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter Longitude"
                  />
                
              </div>
              
              
              </div>
            </motion.div>
    </div>

     <div className="w-full h-[500px]  mt-5">
        {
                     search && 

    <MapComponent
          key={data?.client_service_address}
          address={data?.client_service_address}
          data={data}
          setData={(updated) =>
            setData((prev) => ({ ...prev, ...updated }))
          }
          latKey="service_address_latitude"
          lngKey="service_address_longitude"
          addressKey="client_service_address"
        />
        }
                        </div>
  </>
  );
};

export default EditClientServiceAddress;
