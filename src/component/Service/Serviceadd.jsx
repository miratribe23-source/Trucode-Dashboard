import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoMdClose, IoMdAdd } from "react-icons/io";
import Swal from "sweetalert2";
import { addservicetypeAPI, addsubserviceAPI } from "../../api_services/serviceService";

const Serviceadd = ({ isOpen, setIsOpen }) => {
  const [serviceType, setServiceType] = useState("");
  const [showSubService, setShowSubService] = useState(false);
  const [subServices, setSubServices] = useState([]);
  const [subServiceInput, setSubServiceInput] = useState("");
  const [serviceTypeData, setServiceTypeData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Create Service Type
  const handleCreateService = async (e) => {
    e.preventDefault();
    if (serviceType.trim() === "") {
      Swal.fire({
        title: "Validation Error!",
        text: "Type of Service is required.",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    setLoading(true);
    const payload = { type_of_service: serviceType };
    try {
      const response = await addservicetypeAPI(payload);
      if (response.status === 201) {
        // console.log("response.data.data _____________________>", response.data.data);
        Swal.fire({
          title: "Success!",
          text: "Service Type created successfully!",
          icon: "success",
        });
        setServiceTypeData(response.data.data);
        setShowSubService(true);
      } else if (response.status === 422) {
        // console.log("response.data---------------------->", response.data.data);
        Swal.fire({


          title: "Error!",
          text: "Service Already Exists",
          icon: "error",
        });
      
      }
      else{
        Swal.fire({
          title: "Error!",
          text: response.data?.message || "Failed to create service type. Please try again!",
          icon: "error",
        });
      }

    } catch (error) {
      const apiMessage = error.response?.data?.message;
      Swal.fire({
        title: "Error!",
        text: apiMessage ? apiMessage : "Error occurred while creating service type!",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  // Add Sub-Service
  const addSubService = async () => {
    if (!subServiceInput.trim()) {
      Swal.fire({
        title: "Validation Error!",
        text: "Sub-Service Name is required.",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    if (!serviceTypeData) {
      Swal.fire({
        title: "Validation Error!",
        text: "Create a Service Type first.",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    const payload = {
      service_type_id: serviceTypeData.id,
      sub_service_name: subServiceInput,
    };
    try {
      const response = await addsubserviceAPI(payload);
      if (response.status === 201) {
        Swal.fire({
          title: "Success!",
          text: "Sub-Service added successfully!",
          icon: "success",
        });
        setSubServices([...subServices, response.data.data.sub_service_name]);
        setSubServiceInput("");
      } else {
        Swal.fire({
          title: "Error!",
          text: response.data?.message || "Failed to add sub-service. Please try again!",
          icon: "error",
        });
      }
    } catch (error) {
      const apiMessage = error.response?.data?.message;
      Swal.fire({
        title: "Error!",
        text: apiMessage ? apiMessage : "Error occurred while adding sub-service!",
        icon: "error",
      });
    }
  };

  // Remove Sub-Service from UI (not DB)
  const removeSubService = (idx) => {
    setSubServices(subServices.filter((_, i) => i !== idx));
  };

  // Done: last sub-service input, then close and reset
  const saveSubService = async () => {
    if (subServiceInput.trim()) {
      const payload = {
        service_type_id: serviceTypeData.id,
        sub_service_name: subServiceInput,
      };
      try {
        const response = await addsubserviceAPI(payload);
        if (response.status === 201) {
          setSubServices([...subServices, response.data.data.sub_service_name]);
        } else {
          Swal.fire({
            title: "Error!",
            text: response.data?.message || "Failed to add sub-service. Please try again!",
            icon: "error",
          });
          return;
        }
      } catch (error) {
        const apiMessage = error.response?.data?.message;
        Swal.fire({
          title: "Error!",
          text: apiMessage ? apiMessage : "Something went wrong while creating the service",
          icon: "error",
          confirmButtonText: "Try Again",
        });
        return;
      }
    }
    Swal.fire({
      title: "Success!",
      text: "Service created successfully",
      icon: "success",
      confirmButtonText: "OK",
    });
    // Reset everything & close
    setServiceType("");
    setShowSubService(false);
    setSubServices([]);
    setSubServiceInput("");
    setServiceTypeData(null);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div className="flex fixed inset-0 z-50 justify-center items-center p-4 w-screen h-full bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative p-6 w-full max-w-lg bg-white rounded-lg shadow-lg"
      >
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute -top-3 -right-3 p-2 text-gray-800 bg-white rounded-md shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
        >
          <IoMdClose />
        </button>

        <h2 className="mb-5 text-xl font-medium text-center text-gray-800">
          Create Service
        </h2>

        <form className="space-y-4">
          {!showSubService ? (
            <div className="flex flex-col">
              <label className="block text-sm text-gray-600">Type of Service</label>
              <input
                type="text"
                value={serviceType}
                onChange={e => setServiceType(e.target.value)}
                className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter Type of service"
                disabled={loading}
              />
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleCreateService}
                  className="px-4 py-2 mt-4 text-white rounded-md transition-all bg-primary hover:bg-primary-dark"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create"}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-4 text-center">
                <h3 className="text-lg font-semibold text-gray-700">
                  Service Type: {serviceTypeData?.type_of_service}
                </h3>
              </div>
              <div>
                <label className="block text-sm text-gray-600">Type of Sub-Service</label>
                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Add sub-service..."
                    value={subServiceInput}
                    onChange={e => setSubServiceInput(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={addSubService}
                    className="flex justify-center items-center px-3 py-2 text-sm text-white rounded-md transition-all bg-primary hover:bg-primary-dark"
                  >
                    <IoMdAdd className="text-lg text-white" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {subServices.map((subService, index) => (
                    <span
                      key={index}
                      className="flex gap-1 items-center px-2 py-1 bg-gray-200 rounded"
                    >
                      {subService}
                      <button
                        onClick={() => removeSubService(index)}
                        type="button"
                        className="text-xs text-red-500"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 justify-center mt-4">
                <button
                  type="button"
                  className="px-4 py-2 text-white rounded-md bg-primary hover:bg-primary-dark"
                  onClick={saveSubService}
                >
                  Done
                </button>
                <button
                  type="button"
                  className="px-4 py-2 text-gray-700 bg-gray-300 rounded-md"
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
