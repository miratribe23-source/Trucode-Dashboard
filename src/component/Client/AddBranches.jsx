import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { createBranches } from "../../api_services/branchServies";
import { IoMdClose } from "react-icons/io";
import Swal from "sweetalert2";
import { useLocation } from "react-router-dom";

const AddBranches = ({ isOpen, setIsOpen, currentclientId }) => {
 
  // const [branches, setBranches] = useState({client_id});
  
  const [errors, setErrors] = useState({});  //this is for errors 

  // Handle input change
  const handleChange = (index, field, value) => {
    const newBranches = [...branches];
    newBranches[index][field] = value;
    setBranches(newBranches);
  };

  const addBranch = () => {
    setBranches([
      ...branches,
      { client_id:currentclientId, branch_name: "", branch_address: "" , "status": 1},
    ]);
  };
  

  // Remove a branch field
  const removeBranch = (index) => {
    const newBranches = branches.filter((_, i) => i !== index);
    setBranches(newBranches);
  };

  
  const handleSubmit = async(e) => {
    e.preventDefault();
  
    let valid = true;
  const newErrors = {};
    
      // Validate each branch
  branches.forEach((branch, index) => {
    if (!branch.branch_name || branch.branch_name.trim() === "") {
      newErrors[`branchName${index}`] = "Branch name is required";
      valid = false;
    }
    if (!branch.branch_address || branch.branch_address.trim() === "") {
      newErrors[`branchAddress${index}`] = "Branch address is required";
      valid = false;
    }
    
    // if (branch.latitude === "" || branch.latitude === null || branch.latitude === undefined) {
    //    newErrors[`branchLatitude${index}`]='Branch Latitude is required'
    // }
    // if (branch.longitude === "" || branch.longitude === null || branch.longitude === undefined) {
    //   newErrors[`branchLongitude${index}`] = "Branch Longitude is required";
    // }
    
  });

  setErrors(newErrors);

  if (valid) {

    const payload = {
      branches: branches,  // Wrap the array inside an object
    };
    // // console.log("Form submitted:", branches);
    // Proceed with submitting data to the backend
    // console.log("data submitted bro--->",payload)
    try {
      const branchResp=await createBranches(payload);
      // console.log("ewwww branches are here...",branchResp)
      if(branchResp.status===201){
        Swal.fire({
          title: `Success`,
          text: "Branch Added Successfully",
          icon: "success",
          draggable: true,
      });
        setIsOpen(false);
      }
      
    } 
    catch (error) {
      
    }

  }
};

  
  useEffect(() => {
    if (currentclientId) {
      setBranches([{ client_id: currentclientId, branch_name: "", branch_address: "" , "status": 1}]);
    }
  }, [currentclientId]);  // Runs when currentclientId changes
 
  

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
                    setBranches([{ client_id:currentclientId, branch_name: "", branch_address: "" }]);
                    setErrors({}); // Reset errors
    
                  }
                     }
                  className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
              >
                  <IoMdClose />
              </button>
         

            <form onSubmit={handleSubmit} className="w-full p-4 mx-auto border rounded-lg shadow max-h-[95vh] overflow-auto">
  <h2 className="text-lg font-bold mb-4 text-center">Branch Information</h2>

    {branches.map((branch, index) => (
      <div key={index} className="mb-4 py-3 border-b flex flex-col gap-2">
        {/* Branch Name */}
        <label className="block text-sm text-gray-600">Branch Name:<span className="text-red-500">*</span></label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter Branch Name"
          value={branch.branch_name}  // Updated field name
          onChange={(e) => handleChange(index, "branch_name", e.target.value)} // Updated field name
       required />
        {errors[`branchName${index}`] && (
          <p className="text-red-500 text-sm">{errors[`branchName${index}`]}</p>
        )}

        {/* Branch Address */}
        <label className="block text-sm text-gray-600">Branch Address: <span className="text-red-500">*</span></label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter Branch Address"
          value={branch.branch_address}  // Updated field name
          onChange={(e) => handleChange(index, "branch_address", e.target.value)} // Updated field name
       required />
         {errors[`branchAddress${index}`] && (
          <p className="text-red-500 text-sm">{errors[`branchAddress${index}`]}</p>
        )}
        {/* adding Branch Latitude and Longitude */}
        <label className="block text-sm text-grey-600">Branch Latitude</label>
        <input type="number"
         step="any" 
         className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
         placeholder="Enter Branch Latitude"
         value={branch.latitude}  // Updated field name
         onChange={(e) => handleChange(index, "latitude", e.target.value)} // Updated field nam
        />
        {errors[`branchLatitude${index}`] && (
          <p className="text-red-500 text-sm">{errors[`branchLatitude${index}`]}</p>
        )}

        {/* this is for longitude */}
        <label className="block text-sm text-grey-600">Branch Longitude</label>
        <input type="number"
          step="any" 
         className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
         placeholder="Enter Branch Longitude"
         value={branch.longitude}  // Updated field name
         onChange={(e) => handleChange(index, "longitude", e.target.value)} // Updated field nam
        />
        {errors[`branchLongitude${index}`] && (
          <p className="text-red-500 text-sm">{errors[`branchLongitude${index}`]}</p>
        )}

        {/* Remove Branch Button */}
        {branches.length > 1 && (
          <button
            type="button"
            className="bg-red-500 text-white px-4 py-1 rounded mt-2 w-fit ml-auto"
            onClick={() => removeBranch(index)}
          >
            Remove Branch
          </button>
        )}
      </div>
    ))}

  {/* Add Branch Button */}
 <div className="flex items-center justify-end gap-2">
 <button type="button" className="bg-green-500 text-white px-4 py-1 rounded " onClick={addBranch}>
    + Add Another Branch
  </button>

  {/* Submit Button */}
  <button type="submit" className="bg-primary text-white px-4 py-1 rounded-md  ">
    Save Branches
  </button>
 </div>
</form>

          </motion.div>
        </div>
      )}
    </>
  );
};

export default AddBranches;
