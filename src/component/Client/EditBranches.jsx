import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { editSingleBranchAPI, getClientsAllBranches, getSingleBranchAPI } from '../../api_services/branchServies';
import { getClientBranchesAPI } from '../../api_services/departmentService';
import Swal from 'sweetalert2';
import { IoMdClose } from 'react-icons/io';


const EditBranch = ({isOpen,setIsOpen,currentBranchId,setRefresh}) => {
     const [branches, setBranches] = useState([{ branch_name: "", branch_address: "" }]);
      const [errors, setErrors] = useState({});  //this is for errors 
    
      const handleChange = (field, value) => {
        setBranches((prevBranch) => ({
          ...prevBranch,
          [field]: value,
        }));
      };
      
    
      // Add a new branch field
      const addBranch = () => {
        setBranches([...branches, { name: "", address: "" }]);
      };
    // Function to remove a specific branch
 
      
     // Handle form submission
const handleSubmit =async (e) => {
    e.preventDefault();
  
    // Validate fields (optional)
    let newErrors = {};

    if (!branches.branch_name || branches.branch_name.trim() === "") {
      newErrors.branch_name = "Branch name is required";
    }
    
    if (!branches.branch_address || branches.branch_address.trim() === "") {
      newErrors.branch_address = "Branch address is required";
    }
    
  
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
  
    console.log("Final Branch Data:", branches);
    // Call API to save updated branches here
    try {
    const editBranchResp=await editSingleBranchAPI(currentBranchId,branches);
    console.log("after edit resp data is",editBranchResp.data);
    if(editBranchResp.status===200){
        Swal.fire({
            icon: "success",
            title: "Updated Successfully!",
            text: `${branches.branch_name} and ${branches.branch_address} have been updated.`,
            timer: 1500,
            showConfirmButton: true, // Adds a confirm button
            showCloseButton: true,   // Adds a close (X) button
            confirmButtonText: "OK"  // Custom text for the confirm button
        });
        
    }
            setIsOpen(false);
            setRefresh(prev => !prev);




        
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Update Failed!",
            text: `${error.message}`,
            confirmButtonColor: "#d33"
        });
        
    }

  };

      const fetchClientsBranches = async () => {
        try {
            if (!currentBranchId) return;  // Avoid unnecessary API calls
            const ClientBranchResp = await getSingleBranchAPI(currentBranchId);
             
               
         setBranches({branch_name:ClientBranchResp.data.branch_name,branch_address:ClientBranchResp.data.branch_address});
        } catch (error) {
            console.error("Error fetching client branches:", error);
        }
    };
    
    useEffect(() => {
        fetchClientsBranches();
    }, [currentBranchId]);  // Runs whenever `currentclientId` changes
    
  return (
   
      
      <>
           {isOpen && (
               <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50 p-4">
               <motion.div
                   initial={{ opacity: 0, scale: 0.7 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0, scale: 0.7 }}
                   transition={{ type: "spring", stiffness: 200, damping: 15 }}
                   className="relative w-full max-w-lg rounded-lg my-4  bg-white shadow-lg"
               >
                   <button
                         onClick={() => {
                          setIsOpen(false);
                          setBranches([{ name: "", address: "" }]);
                          setErrors({}); // Reset errors
          
                        }
                           }
                       className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                   >
                       <IoMdClose />
                   </button>
               
                   <form onSubmit={handleSubmit} className="w-full p-4 mx-auto border rounded-lg shadow max-h-[95vh] overflow-auto">
                   <h2 className="text-lg font-bold mb-4 text-center">Edit Branch</h2>

  
      <div  className="mb-4 p-3 border-b">
        <label className="block font-medium">Branch Name:</label>
        <input
          type="text"
          className={`border rounded w-full p-2 mt-1 `}
          placeholder="Enter Branch Name"
          value={branches.branch_name}
          onChange={(e) => handleChange( "branch_name", e.target.value)}
        />
        {errors.branch_name && <p className="text-red-500 text-sm">{errors.branch_name}</p>}

        <label className="block font-medium mt-2">Branch Address:</label>
        <input
          type="text"
          className={`border rounded w-full p-2 mt-1 
          }`}
          placeholder="Enter Branch Address"
          value={branches.branch_address}
          onChange={(e) => handleChange( "branch_address", e.target.value)}
        />
        {errors.branch_address && <p className="text-red-500 text-sm">{errors.branch_address}</p>}

 
      </div>
 

   

    <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md mt-4 w-full">
      Save Branches
    </button>
  </form>
               </motion.div>
             </div>
           )}
         </>
  )
}

export default EditBranch
