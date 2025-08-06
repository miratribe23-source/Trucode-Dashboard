import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoMdClose, IoMdAdd } from "react-icons/io";
import { deleteServiceAPI, editserviceAPI, viewServiceAPI } from "../../api_services/serviceService";
import Swal from "sweetalert2";

const Serviceedit = ({ isOpen, setIsOpen,serviceData  }) => {

  if (!isOpen) return null;

  const [subServiceTypes, setSubServiceTypes] = useState({data: null});
  const [branchName, setBranchName] = useState(["Branch 1", "Branch 2", "Branch 3"]);
  const [inputValue, setInputValue] = useState("");
  const [subServices, setSubServices] = useState(["Sub-Service 1", "Sub-Service 2"]);
  const [subServiceInput, setSubServiceInput] = useState("");
 // State for form data
 const [serviceType, setServiceType] = useState("");
 
 const handleSubmit = async (e) => {
   e.preventDefault();
    try {
      const updatedData = {
        type_of_service: serviceType,
        sub_services: subServices
          .filter((sub) => {
            // Check if the sub_service_name already exists in subServiceTypes.data
            const isDuplicate = subServiceTypes.data?.some(
              (existingSub) =>
                existingSub.sub_service_name.toLowerCase().trim() ===
                sub.sub_service_name.toLowerCase().trim()
            );
            // Include only if id is present or not a duplicate
            return !isDuplicate;
          })
          .map((sub) => ({
            ...(sub.id && { id: sub.id }), // Only include id if it exists
            sub_service_name: sub.sub_service_name,
          }))
      };
      
      console.log("Final Updated Data:", updatedData);
      
      
      
      // Correct API call with valid ID
      // console.log("Is correct handle submit working", updatedData, subServices)
      let id = serviceData?.service_type?.id
      const response = await editserviceAPI(updatedData, id);
      console.log("Service ID to update:", response);
      if (response.status === 200) {
        Swal.fire({
            title: `Success`,
            text: "Service Edited Successfully",
            icon: "success",
            draggable: true,
        });

        // Remove setIsOpen(false) if you want to keep the form open
         setIsOpen(false);

    } else {
        Swal.fire({
          title: `Error`,
          text: "Something Went Wrong!",
          icon: "error",
            draggable: true,
        });
    }
      // Close modal after successful update
      // setIsOpen(false);
    } catch (error) {
      console.error("Error updating service:", error);
    }
  };
  
  
   
  
  const handleSubServiceEdit = (index, value) => {
    // const updatedSubServices = [...subServices];
    // updatedSubServices[index] = value;
    // setSubServices(updatedSubServices);
  };
  
  const addSubService = () => {
    if (subServiceInput.trim() !== "") {
      setSubServices([...subServices, { sub_service_name :  subServiceInput}]);
      setSubServiceInput("");
    }
  };

  const removeSubService = async(index, id) => {
    console.log("RERTRE", index,id);
    if(id){
      console.log("Something");
      Swal.fire({
        title: "Are you sure?",
        text: "Do you really want to delete this sub-service?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            const response = await deleteServiceAPI(id);
            if(response.status == 200){
              const updatedSubServices = subServices.filter((_, i) => i !== index);
              setSubServices(updatedSubServices);
            }
            console.log("Deleted from API", response);
          } catch (error) {
            console.error("Error deleting from API", error);
          }
        }
      })
      
    }else{
      console.log("Npthing");
      const updatedSubServices = subServices.filter((_, i) => i !== index);
      setSubServices(updatedSubServices);
    }
   
  };

  useEffect(() => {
    if (serviceData?.service_type) {
      console.log(serviceData.service_type.sub_services);
      setServiceType(serviceData.service_type.type_of_service || "");
      setSubServices(
        serviceData.service_type.sub_services?.map(({ id, sub_service_name }) => ({
          id,
          sub_service_name,
        })) || []
      );
      setSubServiceTypes({ data : serviceData.service_type.sub_services?.map(({ id, sub_service_name }) => ({
        id,
        sub_service_name,
      })) || []})
            
    }
  }, [serviceData]);


  return (
    <div className="fixed inset-0 flex h-full w-screen z-50 items-center justify-center bg-black bg-opacity-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
        >
          <IoMdClose />
        </button>

        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">
          Edit Service
        </h2>

        <form onSubmit={handleSubmit} className="relative space-y-4">
          {/* Service Name */}
          <div>
            <label className="block text-sm text-gray-600">Type of Service</label>
            <input
              type="text"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter Type of service"
            />
          </div>

          {/* Sub-Service Section with Add Button */}
          <div>
            <label className="block text-sm text-gray-600">Type of Sub-Service</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Add sub-service..."
                value={subServiceInput}
                onChange={(e) => setSubServiceInput(e.target.value)}
              />
              <button
                type="button"
                onClick={addSubService}
                className="flex items-center justify-center rounded-md bg-green-500 px-3 py-2 text-white text-sm hover:bg-green-600 transition-all"
              >
                <IoMdAdd className="text-white text-lg" />
              </button>
            </div>

            {/* Render Sub-Service Tags */}
            <div className="mt-2 flex flex-wrap gap-2">
              {subServices.map((subService, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 bg-gray-200 px-2 py-1 rounded"
                >
                  {subService.sub_service_name}
                  {/* {subService.id && <button onClick={()=>{handleSubServiceEdit()}} type="button"
                    >Edit</button>} */}
                  <button
                    onClick={() => removeSubService(index, subService.id)}
                    type="button"
                    className="text-red-500 text-xs"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-4 flex justify-center gap-4">
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-white"
            >
              Update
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
  );
};

export default Serviceedit;