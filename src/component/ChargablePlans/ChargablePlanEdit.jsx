// import React from 'react'

// const ChargablePlanEdit = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default ChargablePlanEdit


import React, { useEffect, useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import { createChargablePlan, CurrentChargablePlan, updateCurrentChargablePlan } from '../../api_services/ChargablePlans';
import axios from 'axios';
import Swal from 'sweetalert2';

const ChargablePlanEdit = ({isOpen,setIsOpen,planId}) => {
  // following are the useStates
      const [isDropDownOpen, setIsDropDownOpen] = useState(false);
   const [formData, setFormData] = useState();

     

      const handleInputChange = (e) => {
        const { name, value } = e.target;
        console.log("qqqqqqqqqqqqqqqq", name);
    
        // Update form data first
        setFormData(prev => {
            const updatedFormData = { ...prev, [name]: value };
    
            // Extract numeric values for calculation (default to 0 if invalid)
            const amount = parseFloat(updatedFormData.amount) || 0;
            const gst_percentage = parseFloat(updatedFormData.gst_percentage) || 0;
            console.log("your amount and gst percentage will be",amount,gst_percentage)
    
            // Calculate totalAmount if both fields have valid numbers
            if (name === 'gst_percentage' || name === 'amount') {
                if (value === '') {
                    updatedFormData.totalAmount = '';
                    updatedFormData.gst_amount = '';
                } else if (!isNaN(amount) && !isNaN(gst_percentage)) {
                  // this is the amount calculated on Main abount
                    const amt =Number( (amount * gst_percentage) / 100);

                    updatedFormData.gst_amount = amt ;
                    updatedFormData.total_amount = Number(amt + amount);
                    console.log("after op",amt )
                }
            }
    
            return updatedFormData;
        });
    };
    
const handleSubmit= async(e)=>{
  e.preventDefault();
 

  console.log("your form data is here",formData)
  const response= await updateCurrentChargablePlan(planId,formData);
    console.log("",response)

  if(response.status===200){
      Swal.fire({
        title: 'Success!',
        text: 'Chargable Visit Plan Updated Successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
      });

      setIsOpen(false)
    
  }
  else{
    Swal.fire({
      title: 'Error!',
      text: 'Failed to create Chargable Visit Plan. Please try again.',
      icon: 'error',
      confirmButtonText: 'Retry',
    });
  }

}
const  getCurrentEditPlan=async()=>{
    try {
        const response=await CurrentChargablePlan(planId);
        setFormData(response.data)

        
    } catch (error) {
        
    }
}
useEffect(()=>{
    getCurrentEditPlan();

},[planId])
  return (
    <>
    {isOpen && (
        <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
            >
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                >
                    <IoMdClose />
                </button>
                <h2 className="mb-5 text-center text-xl font-medium text-gray-800">
                    Edit Chargable Plan 
                </h2>

                <form className="relative space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm text-gray-600">Plan Name</label>
                        <input
                            name="plan_name"
                            type="text"
                            value={formData?.plan_name}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter name"
                        />
                    </div>

                 
                    <div>
                        <label className="block text-sm text-gray-600">Visit Area</label>
                        <input
                            name="visit_area"
                            type="text"
                            value={formData?.visit_area}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter Plan Validity"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600">Visit Distance</label>
                        <input
                            name="visit_distance"
                            type="Number"
                            value={formData?.visit_distance}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter Plan Validity"
                        />
                    </div>
                    

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm text-gray-600">Amount</label>
                            <input
                                     type="number"
                                     name="amount"
                                     value={formData?.amount}
                                    onChange={handleInputChange}
                                     className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Amount"
/>

                        </div>

                        <div>
                            <label className="block text-sm text-gray-600">GST Percentage</label>
                            <input
                                name="gst_percentage"
                                type="number"
                                value={formData?.gst_percentage}
                                onChange={handleInputChange}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter Amount"
                            />
                        </div>

                        <div>
                        <label className="block text-sm text-gray-600"> GST Amount</label>
                        <input
                            name="gst_amount"
                            type="number"
                            value={formData?.gst_amount}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter GST Amount"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600"> Total Amount</label>
                        <input
                            name="total_amount"
                            type="number"
                            value={formData?.total_amount}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter Total Amount"
                        />
                    </div>
                        
                    </div>

                    <div className="mt-4 flex justify-center gap-4">
                        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-white">
                            Edit
                        </button>
                        <button
                            type="button"
                            className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                            onClick={() => setIsOpen(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    )}
</>
    
      
    
  )
}

export default ChargablePlanEdit
