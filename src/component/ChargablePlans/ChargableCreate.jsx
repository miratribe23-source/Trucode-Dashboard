import React, { useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import { createChargablePlan } from '../../api_services/ChargablePlans';
import axios from 'axios';
import Swal from 'sweetalert2';

const ChargableCreate = ({isOpen,setIsOpen}) => {
  // following are the useStates
      const [isDropDownOpen, setIsDropDownOpen] = useState(false);
   const [formData, setFormData] = useState({
          name: "",
          visitArea:"",
          visitDistance:"",
          amount: "",
          gstPercentage: "",
          totalAmount: "",
          gstAmount:"",
          status: Number(1),
      });

    

      const handleInputChange = (e) => {
        const { name, value } = e.target;
    
        // Update form data first
        setFormData(prev => {
            const updatedFormData = { ...prev, [name]: value };
    
            // Extract numeric values for calculation (default to 0 if invalid)
            const amount = parseFloat(updatedFormData.amount) || 0;
            const gstPercentage = parseFloat(updatedFormData.gstPercentage) || 0;
            console.log("your amount and gst percentage will be",amount,gstPercentage)
    
            // Calculate totalAmount if both fields have valid numbers
            if (name === 'gstPercentage' || name === 'amount') {
                if (value === '') {
                    updatedFormData.totalAmount = '';
                    updatedFormData.gstAmount = '';
                } else if (!isNaN(amount) && !isNaN(gstPercentage)) {
                  // this is the amount calculated on Main abount
                    const amt =Number( (amount * gstPercentage) / 100);

                    updatedFormData.gstAmount = amt ;
                    updatedFormData.totalAmount = Number(amt + amount);
                    console.log("after op",amt )
                }
            }
    
            return updatedFormData;
        });
    };
    
const handleSubmit= async(e)=>{
  e.preventDefault();
  const payload={};
  payload.plan_name=formData.name;
  payload.visit_area=formData.visitArea;
  payload.visit_distance=formData.visitDistance;
  payload.amount=formData.amount;
  payload.gst_percentage=formData.gstPercentage;
  payload.gst_amount=formData.gstAmount;
  payload.total_amount=formData.totalAmount;
  payload.status=formData.status;

  console.log("your form data is here",payload)
  const response= await createChargablePlan(payload);
  if(response.status===201){
      Swal.fire({
        title: 'Success!',
        text: 'Chargable Visit Plan Created Successfully.',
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
  console.log("after plan creation",response)

}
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
                    Create Maintenance Plan
                </h2>

                <form className="relative space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm text-gray-600">Plan Name</label>
                        <input
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter name"
                        />
                    </div>

                 
                    <div>
                        <label className="block text-sm text-gray-600">Visit Area</label>
                        <input
                            name="visitArea"
                            type="text"
                            value={formData.visitArea}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter Plan Validity"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-gray-600">Visit Distance</label>
                        <input
                            name="visitDistance"
                            type="Number"
                            value={formData.visitDistance}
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
  value={formData.amount}
  onChange={handleInputChange}
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Enter Amount"
/>

                        </div>

                        <div>
                            <label className="block text-sm text-gray-600">GST Percentage</label>
                            <input
                                name="gstPercentage"
                                type="number"
                                value={formData.gstPercentage}
                                onChange={handleInputChange}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter Amount"
                            />
                        </div>

                        <div>
                        <label className="block text-sm text-gray-600"> GST Amount</label>
                        <input
                            name="gstAmount"
                            type="number"
                            value={formData.gstAmount}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter GST Amount"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-600"> Total Amount</label>
                        <input
                            name="totalAmount"
                            type="number"
                            value={formData.totalAmount}
                            onChange={handleInputChange}
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="Enter Total Amount"
                        />
                    </div>
                        {/* <div>
                            <label className="block text-sm text-gray-600">No of Preventive Visits</label>
                            <input
                                name="preventiveVisits"
                                type="number"
                                value={formData.preventiveVisits}
                                onChange={handleInputChange}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter number"
                            />
                        </div> */}

                        {/* <div>
                            <label className="block text-sm text-gray-600">No of Corrective Visits</label>
                            <input
                                name="correctiveVisits"
                                type="number"
                                value={formData.correctiveVisits}
                                onChange={handleInputChange}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                placeholder="Enter number"
                            />
                        </div> */}
                    </div>

                    <div className="mt-4 flex justify-center gap-4">
                        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-white">
                            Add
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

export default ChargableCreate
