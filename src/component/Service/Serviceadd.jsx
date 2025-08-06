import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoMdClose, IoMdAdd } from "react-icons/io";
import { addservicetypeAPI, addsubserviceAPI } from "../../api_services/serviceService";
import { containsClass } from "@syncfusion/ej2-base";
import Swal from 'sweetalert2';

const Serviceadd = ({ isOpen, setIsOpen }) => {
  const [serviceType, setServiceType] = useState(""); // Service Type Input
  const [showSubService, setShowSubService] = useState(false); // Toggle Sub-Service
  const [subServices, setSubServices] = useState([]); // Sub-Service List
  const [subServiceInput, setSubServiceInput] = useState(""); // Sub-Service Input
  const [serviceTypeData, setServiceTypeData] = useState(null); // Holds created Service Type Data
  const [loading, setLoading] = useState(false); // API Loading State
  const [apiMessage, setApiMessage] = useState(null); // API Response Message

  // Create Service and Show Sub-Service Section
  const handleCreateService = async (e) => {
    e.preventDefault();
    if (serviceType.trim() !== "") {
      setLoading(true);
      const payload = {
        type_of_service: serviceType,
      };

      try {
        const response = await addservicetypeAPI(payload);

        if (response.status === 201) {
          setApiMessage({
            type: "success",
            text: "Service Type created successfully!",
          });
          console.log("after creating service",response)

          setServiceTypeData(response.data.data); // Store created service type
          setShowSubService(true); // Show Sub-Service section

        } else {
          setApiMessage({
            type: "error",
            text: "Failed to create service type. Please try again!",
          });
        }
      } catch (error) {
        setApiMessage({
          type: "error",
          text: "Error occurred while creating service type!",
        });
      }
      setLoading(false);
    }
  };
  const saveSubService=async()=>{
    try {
      const data={
         service_type_id: serviceTypeData.id,
         sub_service_name:subServiceInput,
      }
      console.log("final Payload bro ",data)
      const response=await addsubserviceAPI(data)
      if(response.status===201){
        setSubServiceInput("")
        setServiceTypeData("")
        Swal.fire({
  title: 'Success!',
  text: 'Service created successfully',
  icon: 'success',
  confirmButtonText: 'OK',
});
      }
    } catch (error) {
      Swal.fire({
  title: 'Error!',
  text: 'Something went wrong while creating the service',
  icon: 'error',
  confirmButtonText: 'Try Again',
});
      
    }
  }

  // Add Sub-Service with API Call
  const addSubService = async () => {
    if (subServiceInput.trim() !== "" && serviceTypeData) {
      const payload = {
        service_type_id: serviceTypeData.id,
        sub_service_name: subServiceInput,
      };

      try {
        const response = await addsubserviceAPI(payload);

        if (response.status === 201) {
          setApiMessage({
            type: "success",
            text: "Sub-Service added successfully!",
          });
          // Add the newly created sub-service to the list
          setSubServices([...subServices, response.data.data.sub_service_name]);
          setSubServiceInput(""); // Clear input field
        } else {
          setApiMessage({
            type: "error",
            text: "Failed to add sub-service. Please try again!",
          });
        }
      } catch (error) {
        setApiMessage({
          type: "error",
          text: "Error occurred while adding sub-service!",
        });
      }
    }
  };

  // Remove Sub-Service
  const removeSubService = (index) => {
    const updatedSubServices = subServices.filter((_, i) => i !== index);
    setSubServices(updatedSubServices);
  };

  // Close modal
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex h-full w-screen items-center justify-center z-50 bg-black bg-opacity-50 p-4">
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
          Create Service
        </h2>

    

        <form className="relative space-y-4">
          {/* Service Type Section */}
          {!showSubService ? (
            <div className="flex justify-center flex-col">
              <label className="block text-sm text-gray-600">Type of Service</label>
              <input
                type="text"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter Type of service"
              />
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleCreateService}
                  className="mt-4 rounded-md bg-primary px-4 py-2 text-white hover:bg-primary-dark transition-all"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Show Service Type Above Sub-Service Section */}
              <div className="mb-4 text-center">
                <h3 className="text-lg font-semibold text-gray-700">
                  Service Type: {serviceTypeData?.type_of_service}
                </h3>
              </div>

              {/* Sub-Service Section */}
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
                    className="flex items-center justify-center rounded-md bg-primary px-3 py-2 text-white text-sm hover:bg-primary-dark transition-all"
                  >
                    <IoMdAdd className="text-white text-lg" />
                  </button>
                </div>

                {/* Render Sub-Service Tags */}
                {/* <div className="mt-2 flex flex-wrap gap-2">
                  {subServices.map((subService, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-1 bg-gray-200 px-2 py-1 rounded"
                    >
                      {subService}
                      <button
                        onClick={() => removeSubService(index)}
                        type="button"
                        className="text-red-500 text-xs"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div> */}
              </div>

              {/* Buttons */}
              <div className="mt-4 flex justify-center gap-4">
                <button
                  type="button"
                  className="rounded-md bg-primary px-4 py-2 text-white hover:bg-primary-dark"
                  onClick={() => {   setIsOpen(false);
                    saveSubService()

                  }}
                >
                  Done
                </button>
                <button
                  type="button"
                  className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </form>
      </motion.div>
    </div>
  );
};

export default Serviceadd;
