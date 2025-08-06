import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import { data } from "autoprefixer";
import { updateServiceDateForTicket } from "../../../api_services/ticketService";

const EditServiceDate = ({isOpen,setIsOpen,ticketId,setFetchAgain}) => {
    const [serviceDate,setServiceDate]=useState("")
    const handleSubmit=async()=>{
      try {
        setIsOpen(!isOpen);
        const data={
          service_request_date:serviceDate,
        }

   const response=await updateServiceDateForTicket(ticketId,data);
   if(response.status==200){
    Swal.fire({
      icon: 'success',
      title: 'Success',
      text: 'Service date updated successfully!',
      confirmButtonColor: '#3085d6',
    });
    setFetchAgain(prev=>!prev)
   }
   

        
      } catch (error) {
        console.log("this is error",error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update service date. Please try again.',
          confirmButtonColor: '#d33',
        });
      }
       


    }
    const handleAdd =()=>{}
    if (!isOpen) return null; // ⬅️ Important: If not open, return nothing
  return (
     <div className="fixed inset-0 flex h-full w-screen items-center justify-center z-50 bg-black bg-opacity-50 p-4 backdrop-blur-sm">
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
    >
      {/* Close Button */}
      <button onClick={() => setIsOpen(false)}
        className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
      >
        <IoMdClose />
      </button>

      <h2 className="mb-5 text-center text-xl font-medium text-gray-800">
      Update Service Date </h2>






{/* First Div
<div className="relative mb-2 w-full ">
  <label htmlFor="" className="block text-sm text-gray-600"> Checklist Name</label>
  <input 
    type="text" 
    // value={formName} 
    // onChange={(e)=>setFormName(e.target.value)}
    placeholder="Enter CheckList Name" 
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  />
</div> */}
 


 
<div className="relative w-full  ">
     <div className="w-full  flex flex-col items-center justify-center">
  <label className="block text-sm font-semibold text-gray-600 m-3"> Enter Service Date</label>
  <DatePicker 
    selected={serviceDate ? new Date(serviceDate) : null}
    onChange={(date) =>
      setServiceDate(date ? format(date, "yyyy-MM-dd") : "")
    }
    minDate={new Date()}
    
    className="w-[full] justify-center items-center  rounded-md  border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    dateFormat="yyyy-MM-dd"
    placeholderText="Select a date"
  />
</div>

   
 
  <div className="flex justify-center">
  <button type="button" onClick={()=>handleSubmit()} className="px-4 py-2 mt-3 bg-primary text-white rounded-lg shadow hover:bg-primary w-20">
  Save
</button>

  </div>
</div>
</motion.div>
</div>
  )
}

export default EditServiceDate
