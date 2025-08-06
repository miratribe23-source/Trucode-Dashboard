import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI } from "../../api_services/technicianService";
import {addClient}from "../../api_services/clientServices"
import Swal from "sweetalert2";
import { fetchLatLong } from "../../api_services/addressService";


const Clientadd = ({ isOpen, setIsOpen }) => {
  

      const [inputValue, setInputValue] = useState("");

//   const handleKeyDown = (e) => {
//     if (e.key === "Enter" && inputValue.trim()) {
//       e.preventDefault();
//       if (!formData.branchName.includes(inputValue.trim())) {
//         setFormData({ ...formData, branchName: [...formData.branchName, inputValue.trim()] });
//         setInputValue("");
//       } else {
//         setErrors({ branchName: "Branch already added" });
//       }
//     }
//   };

//   const removeTag = (index) => {
//     setFormData({ ...formData, branchName: formData.branchName.filter((_, i) => i !== index) });
//   };

   const [formData, setFormData] = useState({
    gstNo: "",
    clientName: "",
    pocName: "",
    pocMobileNumber: "",
    pocEmail: "",
    clientBillingAddress: "",
    panNo: "",
    purchaseManagerName: "",
    purchaseManagerEmail: "",
    purchaseManagerNumber: "",
    clientServiceAddress: "",
    serviceAddressLatitude: "",
    serviceAddressLongitude: "",
    billingLatitude: "",
    billingLongitude: "",
    // branchName: [],
    password: "",
    confirmPassword: "",
    // extra added field
    clientAdmin:"",
    clientAdminMobileNumber:"",
    clientAdminEmail:"",
    amcStatus:"regular",

    // newly added input *****

    billingCity:"",
    billingState:"",
    billingPincode:"",
});

const [errors, setErrors] = useState({});
const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const fetchLatiAndLongiForBillingAddress = async () => {
    console.log("Fetching billing address coordinates...");
  
    if (formData.clientBillingAddress === "") {
      setFormData((prev) => ({
        ...prev,
        billingLatitude: 0,
        billingLongitude: 0,
      }));
      return; // Exit early if no address
    }
  
    try {
      const response = await fetchLatLong(formData.clientBillingAddress);
      console.log("Response from client billing address:", response);
  
      if (response?.lat !== undefined && response?.lng !== undefined) {
        setFormData((prev) => ({
          ...prev,
          billingLatitude: response.lat,
          billingLongitude: response.lng,
        }));
      } else {
        console.warn("No coordinates returned for the address.");
      }
    } catch (error) {
      console.error("Error fetching billing address coordinates:", error);
    }
  };
  
  const fetchLatiAndLongiForServiceAddress = async () => {
    console.log("Fetching service address coordinates...");
  
    if (formData.clientServiceAddress === "") {
      setFormData((prev) => ({
        ...prev,
        serviceAddressLatitude: 0,
        serviceAddressLongitude: 0,
      }));
      return;
    }
  
    try {
      const response = await fetchLatLong(formData.clientServiceAddress);
      console.log("Response from client service address:", response);
  
      if (response?.lat !== undefined && response?.lng !== undefined) {
        setFormData((prev) => ({
          ...prev,
          serviceAddressLatitude: response.lat,
          serviceAddressLongitude: response.lng,
        }));
      } else {
        console.warn("No coordinates returned for the service address.");
      }
    } catch (error) {
      console.error("Error fetching service address coordinates:", error);
    }
  };
  

const closeAddClientModal=()=>{
    setIsOpen(false);
    setFormData("") 
}

const validateForm = () => {
    let newErrors = {};

    // Required fields validation
    if (!formData.clientName.trim()) newErrors.clientName = "Client name is required.";
    if (!formData.pocName.trim()) newErrors.pocName = "POC name is required.";
    if (!formData.clientBillingAddress.trim()) newErrors.clientBillingAddress = "Billing address is required.";
    if (!formData.clientServiceAddress.trim()) newErrors.clientServiceAddress = "Register Address is required.";
    if (!formData.purchaseManagerName.trim()) newErrors.purchaseManagerName = "Purchase manager name is required.";

    // Email validation
    if (!formData.pocEmail.trim()) {
        newErrors.pocEmail = "email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.pocEmail)) {
        newErrors.pocEmail = "Invalid email format.";
    }


  
 

    if (!formData.pocMobileNumber.trim()) {
        newErrors.pocMobileNumber = "POC mobile number is required.";
    } else if (!/^\d{10}$/.test(formData.pocMobileNumber)) {
        newErrors.pocMobileNumber = " mobile number must be exactly 10 digits.";
    }

    if (!formData.purchaseManagerNumber.trim()) {
        newErrors.purchaseManagerNumber = "Purchase manager mobile number is required.";
    } else if (!/^\d{10}$/.test(formData.purchaseManagerNumber)) {
        newErrors.purchaseManagerNumber = "Purchase manager mobile number must be exactly 10 digits.";
    }

    if (!formData.purchaseManagerEmail.trim()) {
        newErrors.purchaseManagerEmail = "Purchase manager email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.purchaseManagerEmail)) {
        newErrors.purchaseManagerEmail = "Invalid email format.";
    }


    // GST Number validation (15 alphanumeric characters)
    // if (!formData.gstNo.trim()) {
    //     newErrors.gstNo = "GST number is required.";
    // } else if (!/^[0-9A-Z]{15}$/.test(formData.gstNo)) {
    //     newErrors.gstNo = "GST number must be exactly 15 characters (alphanumeric).";
    // }

    // PAN Number validation (10 alphanumeric characters)
    // if (!formData.panNo.trim()) {
    //     newErrors.panNo = "PAN number is required.";
    // } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNo)) {
    //     newErrors.panNo = "Invalid PAN number format.";
    // }
// if (formData.branchName.length <= 0) {
//         newErrors.branchName = "Atleast 1 branch required";
//     } 
    // Latitude and Longitude validation
    // if (!formData.billingLatitude.trim()) newErrors.billingLatitude = "Billing latitude is required.";
    // if (!formData.billingLongitude.trim()) newErrors.billingLongitude = "Billing longitude is required.";
    // if (!formData.serviceAddressLatitude.trim()) newErrors.serviceAddressLatitude = "Register Address latitude is required.";
    // if (!formData.serviceAddressLongitude.trim()) newErrors.serviceAddressLongitude = "Register Address longitude is required.";

    // Password validation
    if (!formData.password.trim()) {
        newErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword.trim()) {
        newErrors.confirmPassword = "Confirm password is required.";
    } else if (formData.confirmPassword !== formData.password) {
        newErrors.confirmPassword = "Passwords do not match.";
    }
    // this is the extra fields added and following are the erros for it 
     if (!formData.clientAdmin.trim()) newErrors.clientAdmin = "Client Admin Name is required.";
     if (!formData.clientAdminMobileNumber.trim()) newErrors.clientAdminMobileNumber = "Client Admin Mobile Number is required.";
   // console.log("PRIY AMC STATUS", formData.amcStatus);
     if (!formData.amcStatus.trim()) newErrors.amcStatus = "AMC Status is required.";

     if (!formData.clientAdminEmail.trim()) {
        newErrors.clientAdminEmail = "Client Admin Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.clientAdminEmail)) {
        newErrors.clientAdminEmail = "Invalid email format.";
    }

    if (!formData.clientAdminEmail.trim()) {
        newErrors.clientAdminEmail = " email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.clientAdminEmail)) {
        newErrors.clientAdminEmail = "Invalid email format.";
    }




    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};
const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log("Form Data", formData);
    if (!validateForm()) {
        // console.log("Validation failed:", errors);
        return;
    }

    // console.log("Form submitted successfully:", formData);

    
    try {
        const data = {
            gst_no: formData.gstNo,
            client_name: formData.clientName,
            poc_name: formData.pocName,
            poc_mobile_number: formData.pocMobileNumber,
            poc_email: formData.pocEmail,
            pan_no: formData.panNo,
            client_billing_address: formData.clientBillingAddress,
            billing_address_latitude: formData.billingLatitude,
            billing_address_longitude: formData.billingLongitude,
            client_service_address: formData.clientServiceAddress,
            service_address_latitude: formData.serviceAddressLatitude,
            service_address_longitude: formData.serviceAddressLongitude,
            purchase_manager_name: formData.purchaseManagerName,
            purchase_manager_email: formData.purchaseManagerEmail,
            purchase_manager_mobile: formData.purchaseManagerNumber,
            password: formData.password,
            password_confirmation: formData.confirmPassword,
            // branches: formData.branchName,
            // extra added fields are here 
            client_admin:formData.clientAdmin,
            admin_mobile_number:formData.clientAdminMobileNumber,
            admin_email:formData.clientAdminEmail,
            amc_status  :formData.amcStatus,

        };

        console.log("Formatted Data--->:", data);

        const response = await addClient(data);
        // console.log("Client adding resp:", response);
         if (response.status == 201) {
                        Swal.fire({
                            title: `Success`,
                            text: "Client Added Successfully",
                            icon: "success",
                            draggable: true,
                        });
                        setIsOpen(false); 
                        setFormData({
                            gstNo: "",
                            clientName: "",
                            pocName: "",
                            pocMobileNumber: "",
                            pocEmail: "",
                            clientBillingAddress: "",
                            panNo: "",
                            purchaseManagerName: "",
                            purchaseManagerEmail: "",
                            purchaseManagerNumber: "",
                            clientServiceAddress: "",
                            serviceAddressLatitude: "",
                            serviceAddressLongitude: "",
                            billingLatitude: "",
                            billingLongitude: "",
                            branchName: [],
                            password: "",
                            confirmPassword: "",
                        });
                    }
                     else {
                        // console.log("your error is ",response.response.data.error)
                        Swal.fire({
                            text: `${response.response.data.error}`,
                            icon: "error",
                            draggable: true,
                        });
                    }
          
    } catch (error) {
        // console.error("Error in handleSubmit:", error.response.data.message);
    }
};

    useEffect(()=>{
        const handler = setTimeout(() => {
            if (formData.clientBillingAddress) {
        fetchLatiAndLongiForBillingAddress()

            }
          }, 500); // 500ms debounce delay
      // Cleanup function to clear previous timer

        return () => {
    clearTimeout(handler);
  };

  
    },[formData.clientBillingAddress]);

    useEffect(()=>{
        const handler = setTimeout(() => {
            if (formData.clientServiceAddress) {
              fetchLatiAndLongiForServiceAddress();
            }
          }, 500); // 500ms debounce delay

         // Cleanup function to clear previous timer
  return () => {
    clearTimeout(handler);
  };
},[formData.clientServiceAddress]);


    return (
        <>
            {isOpen && (
                <div  className="fixed inset-0   flex h-screen z-50 overflow-auto w-screen items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm  ">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className=" relative mt-[17rem] mb-1 w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg "
                    >
                        <button
                            onClick={() => {
                                closeAddClientModal();
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2  text-gray-800 
                            shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Add New Client</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4 mb-6  mt-4 "
                            onSubmit={handleSubmit}
                        >
                            {/* Full Name */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {/* this is for the GST number */}
                            <div>
                                <label className="block text-sm text-gray-600">GST No.</label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter GST No here"
                                    value={formData.gstNo}
                                    onChange={(e) => setFormData({ ...formData, gstNo: e.target.value })}
                                />
                                {errors.gstNo && <p className="text-xs text-red-500">{errors.gstNo}</p>}
                            </div>
                            {/* this is for the Client name */}
                            <div>
  <label className="block text-sm text-gray-600">
    Company Name <span className="text-red-500">*</span>
  </label>
  <input
    type="text"
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    placeholder="Company Name"
    value={formData.clientName}
    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
    required
  />
  {errors.clientName && <p className="text-xs text-red-500">{errors.clientName}</p>}
</div>


                            {/* this is for the Owner name */}
                            <div>
                                <label className="block text-sm text-gray-600">Owner Name <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Owner Name"
                                    value={formData.pocName}
                                    onChange={(e) => setFormData({ ...formData, pocName: e.target.value })}
                               required
                               />
                                {errors.pocName && <p className="text-xs text-red-500">{errors.pocName}</p>}
                            </div>

                            {/* poc mobile number is here */}
                            <div>
                                <label className="block text-sm text-gray-600">Owner Number <span className="text-red-500">*</span></label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Mobile Number"
                                    value={formData.pocMobileNumber}
                                    onChange={(e) => {
                                        const onlyNums = e.target.value.replace(/[^0-9]/g, "").slice(0,10);
                                        setFormData({ ...formData, pocMobileNumber: onlyNums })}

                                    }
                                    required
                               />
                                {errors.pocMobileNumber && <p className="text-xs text-red-500">{errors.pocMobileNumber}</p>}
                            </div>


                            {/* Email */}
                            <div>
  <label className="block text-sm text-gray-600">
    Owner Email <span className="text-red-500">*</span>
  </label>
  <input
    type="email"
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    placeholder="Owner email"
    value={formData.pocEmail}
    onChange={(e) => {
      const value = e.target.value;
      setFormData({ ...formData, pocEmail: value });

      // Better email validation using regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setErrors({ ...errors, pocEmail: "Please enter a valid email address" });
      } else {
        setErrors({ ...errors, pocEmail: "" }); // Clear error
      }
    }}
    required
  />
  {errors.poc_email && (
    <p className="text-xs text-red-500">{errors.pocEmail}</p>
  )}
</div>

 





                              {/* this is for the pan number */}
                              <div>
                                    <label className="block text-sm text-gray-600">PAN No</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter pan number"
                                        value={formData.panNo}
                                        onChange={(e) =>{ 
                                            const inputPanValue = e.target.value.slice(0,10);
                                            setFormData({ ...formData, panNo: inputPanValue })}}
                                        
                                   />
                                    {errors.panNo && <p className="text-xs text-red-500">{errors.panNo}</p>}
                                </div>



                                <div>
                                    <label className="block text-sm text-gray-600">Client Billing Address <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter client billing address"
                                        value={formData.clientBillingAddress}
                                        onChange={(e) => setFormData({ ...formData, clientBillingAddress: e.target.value })}
                                        required />
                                    {errors.clientBillingAddress && <p className="text-xs text-red-500">{errors.clientBillingAddress}</p>}
                                </div>

                                   {/* this is for the lattitude and longitude here  */}
                                   <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm text-gray-600">Latitude</label>
                                    <input
                                        type="number"
                                        step="any"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager Name"
                                        value={formData.billingLatitude}
                                        readOnly
                                        // onChange={(e) => setFormData({ ...formData, billingLatitude: e.target.value })}
                                    />
                                    {errors.billingLatitude && <p className="text-xs text-red-500">{errors.billingLatitude}</p>}
                                </div>
                                {/* longitude is here */}
                                <div>
                                    <label className="block text-sm text-gray-600">Longitude</label>
                                    <input
                                         type="number"
                                        step="any"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager Name"
                                        value={formData.billingLongitude}
                                        readOnly
                                        //onChange={(e) => setFormData({ ...formData, billingLongitude: e.target.value })}
                                    />
                                    {errors.billingLongitude && <p className="text-xs text-red-500">{errors.billingLongitude}</p>}
                                </div>

                                    </div>

                                    {/* client Register Address */}
                                    <div>
                                    <label className="block text-sm text-gray-600">Client Registered Address <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter client Registered Address"
                                        value={formData.clientServiceAddress}
                                        onChange={(e) => setFormData({ ...formData, clientServiceAddress: e.target.value })}
                                        required />
                                    {errors.clientServiceAddress && <p className="text-xs text-red-500">{errors.clientServiceAddress}</p>}
                                </div>


                                {/* this is for the Register Address latitude and longitude */}
                                  {/* this is for the lattitude and longitude here  */}
                                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm text-gray-600">Latitude</label>
                                    <input
                                         type="number"
                                        step="any"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager latitude"
                                        readOnly
                                        value={formData.serviceAddressLatitude}
                                        // onChange={(e) => setFormData({ ...formData, serviceAddressLatitude: e.target.value })}
                                    />
                                    {errors.serviceAddressLatitude && <p className="text-xs text-red-500">{errors.serviceAddressLatitude}</p>}

                                    
                                </div>
                                {/* longitude is here */}
                                <div>
                                    <label className="block text-sm text-gray-600">Longitude</label>
                                    <input
                                         type="number"
                                        step="any"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager longitude"
                                        value={formData.serviceAddressLongitude}
                                        readOnly
                                        // onChange={(e) => setFormData({ ...formData, serviceAddressLongitude: e.target.value })}
                                    />
                                    {errors.serviceAddressLongitude && <p className="text-xs text-red-500">{errors.serviceAddressLongitude}</p>}
                                </div>

                                    </div>
                                      {/* this is for the purchase manager name */}
                                    <div>
                                    <label className="block text-sm text-gray-600">Purchase Manager Name <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager Name"
                                        value={formData.purchaseManagerName}
                                        onChange={(e) =>  setFormData({ ...formData, purchaseManagerName: e.target.value })}
                                        required/>
                                    {errors.purchaseManagerName && <p className="text-xs text-red-500">{errors.purchaseManagerName}</p>}
                                            </div>

                                            <div>
                                        <label className="block text-sm text-gray-600">
                                     Purchase Manager email <span className="text-red-500">*</span>
                                        </label>
                                     <input
                            type="email"
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Purchase Manager email"
                 value={formData.purchaseManagerEmail}
        onChange={(e) => {
      const value = e.target.value;
      setFormData({ ...formData, purchaseManagerEmail: value });

      // Email validation using regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setErrors({
          ...errors,
          purchaseManagerEmail: "Please enter a valid email address",
        });
      } else {
        setErrors({
          ...errors,
          purchaseManagerEmail: "",
        });
      }
    }}
    required
  />
  {errors.purchaseManagerEmail && (
    <p className="text-xs text-red-500">{errors.purchaseManagerEmail}</p>
  )}
</div>


                                <div>
                                    <label className="block text-sm text-gray-600">Purchase Manager Mobile <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager mobile"
                                        value={formData.purchaseManagerNumber}
                                        onChange={(e) => {
                                            const onlyNums = e.target.value.replace(/[^0-9]/g, "").slice(0,10);
                                            setFormData({ ...formData, purchaseManagerNumber: onlyNums })}
                                        } 
                                        required />
                                    {errors.purchaseManagerNumber && <p className="text-xs text-red-500">{errors.purchaseManagerNumber}</p>}
                                </div>
{/* ************************************** ADD CLIENT_ADMIN DATA HERE************************************************************* */}
                                    <div>
                                    <label className="block text-sm text-gray-600">Client Admin<span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Client Admin"
                                        value={formData.clientAdmin}
                                        onChange={(e) => setFormData({ ...formData, clientAdmin: e.target.value })}
                                        required />
                                    {errors.clientAdmin && <p className="text-xs text-red-500">{errors.clientAdmin}</p>}
                                </div>


                                <div>
  <label className="block text-sm text-gray-600">
    Client Admin Email <span className="text-red-500">*</span>
  </label>
  <input
    type="email"
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    placeholder="Client Admin Email"
    value={formData.clientAdminEmail}
    onChange={(e) => {
      const value = e.target.value;
      setFormData({ ...formData, clientAdminEmail: value });

      // Email validation using regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        setErrors({
          ...errors,
          clientAdminEmail: "Please enter a valid email address",
        });
      } else {
        setErrors({
          ...errors,
          clientAdminEmail: "",
        });
      }
    }}
    required
  />
  {errors.clientAdminEmail && (
    <p className="text-xs text-red-500">{errors.clientAdminEmail}</p>
  )}
</div>


                                <div>
                                    <label className="block text-sm text-gray-600">Client Admin Mobile <span className="text-red-500">*</span></label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Client Admin Mobile"
                                        value={formData.clientAdminMobileNumber}
                                        onChange={(e) => {
                                            const onlyNums = e.target.value.replace(/[^0-9]/g, "").slice(0,10);
                                            setFormData({ ...formData, clientAdminMobileNumber: onlyNums })}
                                        } 
                                        required  />
                                    {errors.clientAdminMobileNumber && <p className="text-xs text-red-500">{errors.clientAdminMobileNumber}</p>}
                                </div>

                                <div>
  <label className="block text-sm text-gray-600">AMC Status <span className="text-red-500">*</span></label>
  <select
    name="amcStatus"
    id="amcStatus"
    className="block text-sm text-gray-600"
    value={formData.amcStatus} // Set default value from state
    onChange={(e) => setFormData({ ...formData, amcStatus: e.target.value })}
    required >
    <option value="regular">Regular</option>
    <option value="life_time_free">Life Time Free</option>
  </select>
  
  {errors.amcStatus && <p className="text-xs text-red-500">{errors.amcStatus}</p>}
</div>

                                {/* this is for the password */}
                                <div className="relative">
                                    <label className="block text-sm text-gray-600">Password <span className="text-red-500">*</span></label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        required/>
                                    <button
                                        type="button"
                                        className="absolute right-3 top-8 text-sm text-gray-500"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FaRegEyeSlash /> : <IoEye />}
                                    </button>
                                    {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
                                </div>

                                <div className="relative">
                                    <label className="block text-sm text-gray-600">Confirm Password <span className="text-red-500">*</span></label>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Confirm password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        required/>
                                    <button
                                        type="button"
                                        className="absolute right-3 top-8 text-sm text-gray-500"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? <FaRegEyeSlash /> : <IoEye />}
                                    </button>
                                    {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
                                </div>
                                
                            </div>

                            {/* Buttons */}
                            <div className="mt-4 flex justify-center gap-4 ">
                               
                                <button
                                    type="button"
                                    className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-md bg-primary px-4 py-2 text-white "
                                >
                                    Add
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default Clientadd;
