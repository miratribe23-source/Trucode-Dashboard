import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI } from "../../api_services/technicianService";
import { addClient, editClientAPI, getCurrentClientAPI } from "../../api_services/clientServices";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";

const ClientEdit = ({ isOpen, setIsOpen, currentclientId, setCurrentclientId ,  setRefresh}) => {
    const [inputValue, setInputValue] = useState("");
    const dispatch=useDispatch()

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && inputValue.trim()) {
            e.preventDefault();
            if (!formData.branchName.includes(inputValue.trim())) {
                setFormData({ ...formData, branchName: [...formData.branchName, inputValue.trim()] });
                setInputValue("");
            } else {
                setErrors({ branchName: "Branch already added" });
            }
        }
    };

    const removeTag = (index) => {
        setFormData({ ...formData, branchName: formData.branchName.filter((_, i) => i !== index) });
    };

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
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        let newErrors = {};

        // Required fields validation
        if (!formData.clientName.trim()) newErrors.clientName = "Client name is required.";
        if (!formData.pocName.trim()) newErrors.pocName = "POC name is required.";
        if (!formData.clientBillingAddress.trim()) newErrors.clientBillingAddress = "Billing address is required.";
        if (!formData.clientServiceAddress.trim()) newErrors.clientServiceAddress = "Service address is required.";
        if (!formData.purchaseManagerName.trim()) newErrors.purchaseManagerName = "Purchase manager name is required.";

        // Email validation
        if (!formData.pocEmail.trim()) {
            newErrors.pocEmail = "POC email is required.";
        } else if (!/\S+@\S+\.\S+/.test(formData.pocEmail)) {
            newErrors.pocEmail = "Invalid email format.";
        }

        if (!formData.purchaseManagerEmail.trim()) {
            newErrors.purchaseManagerEmail = "Purchase manager email is required.";
        } else if (!/\S+@\S+\.\S+/.test(formData.purchaseManagerEmail)) {
            newErrors.purchaseManagerEmail = "Invalid email format.";
        }

        if (!formData.pocMobileNumber.trim()) {
            newErrors.pocMobileNumber = "POC mobile number is required.";
        } else if (!/^\d{10}$/.test(formData.pocMobileNumber)) {
            newErrors.pocMobileNumber = "POC mobile number must be exactly 10 digits.";
        }

        if (!formData.purchaseManagerNumber.trim()) {
            newErrors.purchaseManagerNumber = "Purchase manager mobile number is required.";
        } else if (!/^\d{10}$/.test(formData.purchaseManagerNumber)) {
            newErrors.purchaseManagerNumber = "Purchase manager mobile number must be exactly 10 digits.";
        }

        // GST Number validation (15 alphanumeric characters)
        if (!formData.gstNo.trim()) {
            newErrors.gstNo = "GST number is required.";
        } else if (!/^[0-9A-Z]{15}$/.test(formData.gstNo)) {
            newErrors.gstNo = "GST number must be exactly 15 characters (alphanumeric).";
        }

        // PAN Number validation (10 alphanumeric characters)
        if (!formData.panNo.trim()) {
            newErrors.panNo = "PAN number is required.";
        } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNo)) {
            newErrors.panNo = "Invalid PAN number format.";
        }
        // if (formData.branchName.length <= 0) {
        //     newErrors.branchName = "Atleast 1 branch required";
        // }
        // Latitude and Longitude validation
        if (!formData.billingLatitude.trim()) newErrors.billingLatitude = "Billing latitude is required.";
        if (!formData.billingLongitude.trim()) newErrors.billingLongitude = "Billing longitude is required.";
        if (!formData.serviceAddressLatitude.trim()) newErrors.serviceAddressLatitude = "Service address latitude is required.";
        if (!formData.serviceAddressLongitude.trim()) newErrors.serviceAddressLongitude = "Service address longitude is required.";

        //******************************** */ this is the validation of client admin section ******************************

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

        // Password validation

        
// Validate password
// if (!formData.password.trim()) {
//     newErrors.password = "Password is required.";
// } else if (formData.password.length < 6) {
//     newErrors.password = "Password must be at least 6 characters.";
// }

// Validate confirm password
// if (!formData.confirmPassword.trim()) {
//     newErrors.confirmPassword = "Confirm password is required.";
// } else if (formData.confirmPassword.length < 6) {
//     newErrors.confirmPassword = "Confirm password must be at least 6 characters.";
// }

// Check if passwords match
// if (formData.confirmPassword !== formData.password) {
//     newErrors.confirmPassword = "Passwords do not match.";
// }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data", formData);
    if (!validateForm()) {
        console.log("Validation failed:", errors);
        return;
    }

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
            client_admin:formData.clientAdmin,
            admin_mobile_number:formData.clientAdminMobileNumber,
            admin_email:formData.clientAdminEmail,
            amc_status:formData.amcStatus,
            status: 1 ,
            // password: formData.password,
            // password_confirmation: formData.confirmPassword,
            // branches: formData.branchName

        };

        let id = currentclientId;
        console.log("Formatted Data:", data);

        // const response=100;
        const response = await editClientAPI(data, id);
        console.log("Client edit bro ----->>>>:", response);

        if (response.status === 200) {
            Swal.fire({
                title: `Success`,
                text: "Client Edited Successfully",
                icon: "success",
                draggable: true,
            });
          
            // Remove setIsOpen(false) if you want to keep the form open
            // setFetchAgainClient(true)// fetch again the client so updated info will be stored....

             setIsOpen(false);
            setCurrentclientId(null);
            setRefresh(prev => !prev);

            // Reset form data only after successful submission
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
            });
        } else {
            Swal.fire({
                text: `${response.response.data.error}`,
                icon: "error",
                draggable: true,
            });
        }
    } catch (error) {
        console.error("Error in handleSubmit:", error);
    }
};

    const fetchCurrentClientAPI = async () => {
        let id = currentclientId;
        console.log("Current Technician--->", id);
        const response = await getCurrentClientAPI(id);
        console.log("your lovely clinent is here bro--->",response.data);
        if (response.status == 200) {
            setFormData({
                gstNo: response.data.gst_no|| "",
                clientName: response.data.client_name|| "",
                pocName: response.data.poc_name|| "",
                pocMobileNumber: response.data.poc_mobile_number|| "",
                pocEmail: response.data.poc_email|| "",
                panNo: response.data.pan_no|| "",
                clientBillingAddress: response.data.client_billing_address|| "",
                billingLatitude: response.data.billing_address_latitude|| "",
                billingLongitude: response.data.billing_address_longitude|| "",
                clientServiceAddress: response.data.client_service_address|| "",
                serviceAddressLatitude: response.data.service_address_latitude|| "",
                serviceAddressLongitude: response.data.service_address_longitude|| "",
                purchaseManagerName: response.data.purchase_manager_name|| "",
                purchaseManagerEmail: response.data.purchase_manager_email|| "",
                purchaseManagerNumber: response.data.purchase_manager_mobile|| "",
                branches: response.data.branchName|| "",
                clientAdmin:response.data.client_admin|| "",
                clientAdminEmail:response.data.admin_email || "",
                clientAdminMobileNumber:response.data.admin_mobile_number || "",
                 amcStatus:response.data.amc_status || "",
                //  password:response.data.password || "",
                // confirmPassword: response.data.password_confirmation || "",



            });
        }
    };
    useEffect(() => {
    if (currentclientId) {
        console.log("Fetching data for client", currentclientId);
        fetchCurrentClientAPI();
    }
}, [currentclientId]);

// console.log("Hello Form DATA",formData)
    return (
        <>
            {isOpen && (
                <div className=" fixed inset-0   flex h-screen z-50 overflow-auto w-screen items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className=" relative mt-[12rem] mb-1 w-full max-w-2xl rounded-lg bg-white p-6 shadow-lg "
                    >
                        <button
                            onClick={() => {
                                setIsOpen(false);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Edit Client</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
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
                                    <label className="block text-sm text-gray-600">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter full name"
                                        value={formData.clientName}
                                        onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                                    />
                                    {errors.clientName && <p className="text-xs text-red-500">{errors.clientName}</p>}
                                </div>

                                {/* this is for the point of contact name */}
                                <div>
                                    <label className="block text-sm text-gray-600">Point of Contact Name</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Point of Contact Name"
                                        value={formData.pocName}
                                        onChange={(e) => setFormData({ ...formData, pocName: e.target.value })}
                                    />
                                    {errors.pocName && <p className="text-xs text-red-500">{errors.pocName}</p>}
                                </div>

                                {/* poc mobile number is here */}
                                <div>
                                    <label className="block text-sm text-gray-600">Point of Contact Number</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Mobile Number"
                                        value={formData.pocMobileNumber}
                                        onChange={(e) => setFormData({ ...formData, pocMobileNumber: e.target.value })}
                                    />
                                    {errors.pocMobileNumber && <p className="text-xs text-red-500">{errors.pocMobileNumber}</p>}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm text-gray-600"> Point of Contact Email</label>
                                    <input
                                        type="email"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder=" Point of Contact email"
                                        value={formData.pocEmail}
                                        onChange={(e) => setFormData({ ...formData, pocEmail: e.target.value })}
                                    />
                                    {errors.pocEmail && <p className="text-xs text-red-500">{errors.pocEmail}</p>}
                                </div>
                                {/* this is for the pan number */}
                                <div>
                                    <label className="block text-sm text-gray-600">Pan No</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter pan number"
                                        value={formData.panNo}
                                        onChange={(e) => setFormData({ ...formData, panNo: e.target.value })}
                                    />
                                    {errors.panNo && <p className="text-xs text-red-500">{errors.panNo}</p>}
                                </div>

                                {/* this is for the mobile number */}
                                {/* <div>
                                    <label className="block text-sm text-gray-600">Mobile Number</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter phone number"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                                </div> */}

                                {/* this is for the client billing address */}
                                <div>
                                    <label className="block text-sm text-gray-600">Client Billing Address</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter client billing address"
                                        value={formData.clientBillingAddress}
                                        onChange={(e) => setFormData({ ...formData, clientBillingAddress: e.target.value })}
                                    />
                                    {errors.clientBillingAddress && <p className="text-xs text-red-500">{errors.clientBillingAddress}</p>}
                                </div>

                                {/* this is for the lattitude and longitude here  */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm text-gray-600">Latitude</label>
                                        <input
                                            type="tel"
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Purchase Manager Name"
                                            value={formData.billingLatitude}
                                            onChange={(e) => setFormData({ ...formData, billingLatitude: e.target.value })}
                                        />
                                        {errors.billingLatitude && <p className="text-xs text-red-500">{errors.billingLatitude}</p>}
                                    </div>
                                    {/* longitude is here */}
                                    <div>
                                        <label className="block text-sm text-gray-600">Longitude</label>
                                        <input
                                            type="tel"
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Purchase Manager Name"
                                            value={formData.billingLongitude}
                                            onChange={(e) => setFormData({ ...formData, billingLongitude: e.target.value })}
                                        />
                                        {errors.billingLongitude && <p className="text-xs text-red-500">{errors.billingLongitude}</p>}
                                    </div>
                                </div>

                                {/* client Service address */}
                                <div>
                                    <label className="block text-sm text-gray-600">Client Service Address</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter client Service address"
                                        value={formData.clientServiceAddress}
                                        onChange={(e) => setFormData({ ...formData, clientServiceAddress: e.target.value })}
                                    />
                                    {errors.clientServiceAddress && <p className="text-xs text-red-500">{errors.clientServiceAddress}</p>}
                                </div>

                                {/* this is for the service address latitude and longitude */}
                                {/* this is for the lattitude and longitude here  */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm text-gray-600">Latitude</label>
                                        <input
                                            type="tel"
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="latitude"
                                            value={formData.serviceAddressLatitude}
                                            onChange={(e) => setFormData({ ...formData, serviceAddressLatitude: e.target.value })}
                                        />
                                        {errors.serviceAddressLatitude && <p className="text-xs text-red-500">{errors.serviceAddressLatitude}</p>}
                                    </div>
                                    {/* longitude is here */}
                                    <div>
                                        <label className="block text-sm text-gray-600">Longitude</label>
                                        <input
                                            type="tel"
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder=" longitude"
                                            value={formData.serviceAddressLongitude}
                                            onChange={(e) => setFormData({ ...formData, serviceAddressLongitude: e.target.value })}
                                        />
                                        {errors.serviceAddressLongitude && <p className="text-xs text-red-500">{errors.serviceAddressLongitude}</p>}
                                    </div>
                                </div>
                                {/* this is for the purchase manager name */}
                                <div>
                                    <label className="block text-sm text-gray-600">Purchase Manager Name</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager Name"
                                        value={formData.purchaseManagerName}
                                        onChange={(e) => setFormData({ ...formData, purchaseManagerName: e.target.value })}
                                    />
                                    {errors.purchaseManagerNumber && <p className="text-xs text-red-500">{errors.purchaseManagerName}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">Purchase Manager email</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager email"
                                        value={formData.purchaseManagerEmail}
                                        onChange={(e) => setFormData({ ...formData, purchaseManagerEmail: e.target.value })}
                                    />
                                    {errors.purchaseManagerEmail && <p className="text-xs text-red-500">{errors.purchaseManagerEmail}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">Purchase Manager Mobile</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Purchase Manager mobile"
                                        value={formData.purchaseManagerNumber}
                                        onChange={(e) => setFormData({ ...formData, purchaseManagerNumber: e.target.value })}
                                    />
                                    {errors.purchaseManagerNumber && <p className="text-xs text-red-500">{errors.purchaseManagerNumber}</p>}

                                </div>

                                {/* **********************Client Admin ***************** */}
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

{/* *********************************client admin email *******************************************/}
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

{/* *******************************client admin mobile number******************************** */}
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

    {/* *************************************************Client AMC Status ************************************************* */}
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
{/* ***********************************this is for the Password***************************** */}
 {/* <div className="relative">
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
                                </div> */}

        {/* *************************this is for the Confirm Password  ******************** */}
         {/* <div className="relative">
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
                                        </div> */}



                                {/* following is for to the edit branches  */}
                                {/* <div>
      <label className="block text-sm text-gray-600">Branch Name</label>
      <div className="flex flex-wrap gap-2 border border-gray-300 p-2 rounded-md">
        {formData.branchName.map((tag, index) => (
          <span key={index} className="flex items-center gap-1 bg-gray-200 px-2 py-1 rounded">
            {tag}
            <button onClick={() => removeTag(index)} className="text-red-500 text-xs">✕</button>
          </span>
        ))}
        <input
          type="text"
          className="flex-1 outline-none px-2 py-1 text-sm"
          placeholder="Add branch..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
      {errors.branchName && <p className="text-xs text-red-500">{errors.branchName}</p>}
    </div>
                             */}
                   






                                {/* <div>
                                    <label className="block text-sm text-gray-600">Branch Name</label>
                                    <div className="flex flex-wrap gap-2 rounded-md border border-gray-300 p-2">
                                        {formData?.branchName?.map((tag, index) => (
                                            <span
                                                key={index}
                                                className="flex items-center gap-1 rounded bg-gray-200 px-2 py-1"
                                            >
                                                {tag}
                                                <button
                                                    onClick={() => removeTag(index)}
                                                    className="text-xs text-red-500"
                                                >
                                                    ✕
                                                </button>
                                            </span>
                                        ))}
                                        <input
                                            type="text"
                                            className="flex-1 px-2 py-1 text-sm outline-none"
                                            placeholder="Add branch..."
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            onKeyDown={handleKeyDown}
                                        />
                                    </div>
                                    {errors.branchName && <p className="text-xs text-red-500">{errors.branchName}</p>}
                                </div> */}

                                {/* this is for the password */}
                                {/* <div className="relative">
                                    <label className="block text-sm text-gray-600">Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-8 text-sm text-gray-500"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FaRegEyeSlash /> : <IoEye />}
                                    </button>
                                    {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
                                </div> */}

                                {/* <div className="relative">
                                    <label className="block text-sm text-gray-600">Confirm Password</label>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Confirm password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    />
                                    <button
                                        type="button"
                                        className="absolute right-3 top-8 text-sm text-gray-500"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? <FaRegEyeSlash /> : <IoEye />}
                                    </button>
                                    {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
                                </div> */}
                            </div>

                            {/* Buttons */}
                            <div className="mt-4 flex justify-center gap-4">
                                <button
                                    type="button"
                                    className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-md bg-primary px-4 py-2 text-white"
                                >
                                    Edit
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default ClientEdit;
