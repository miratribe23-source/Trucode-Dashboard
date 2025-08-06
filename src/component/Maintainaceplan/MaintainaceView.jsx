import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI } from "../../api_services/technicianService";
import Swal from "sweetalert2";
import { addSupportAPI } from "../../api_services/supportService";
const districts = [
    "Ahmednagar",
    "Akola",
    "Amravati",
    "Aurangabad",
    "Beed",
    "Bhandara",
    "Buldhana",
    "Chandrapur",
    "Dhule",
    "Gadchiroli",
    "Gondia",
    "Hingoli",
    "Jalgaon",
    "Jalna",
    "Kolhapur",
    "Latur",
    "Mumbai City",
    "Mumbai Suburban",
    "Nagpur",
    "Nanded",
    "Nandurbar",
    "Nashik",
    "Osmanabad",
    "Palghar",
    "Parbhani",
    "Pune",
    "Raigad",
    "Ratnagiri",
    "Sangli",
    "Satara",
    "Sindhudurg",
    "Solapur",
    "Thane",
    "Wardha",
    "Washim",
    "Yavatmal",
];

const MaintainaceView = ({ isOpen, setIsOpen, data }) => {
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);

    
    console.log("MaintainaceView rendered", isOpen, data);


  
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
                            onClick={() => {
                                setIsOpen(false);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">View Maintainace plan</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
                         
                        >
                            {/* Full Name */}

                            <div>
                                <label className="block text-sm text-gray-600"> Plan Name</label>
                                <input
  type="text"
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  value={data?.plan_name || "-"}
  readOnly
/>
                            </div>

                         
                            <div className="relative text-gray-600">
      {/* Label */}
      <label className="block text-sm text-gray-600">      Plan type</label>

      <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter  Plan validity"
                                    value={data?.plan_type || "-"}
                                    readOnly
                                />

     
    </div>

                            {/* Pincode & Phone */}
                                <div>
                                    <label className="block text-sm text-gray-600">Plan Description</label>
                                    <input
                                        type="textarea"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Plan Description"
                                        value={data?.plan_description || "-"}
                                    readOnly
                                    />
                                </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm text-gray-600"> Plan validity</label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter  Plan validity"
                                    value={data?.plan_validity || "-"}
                                    readOnly
                                />
                            </div>
                                <div>
                                    <label className="block text-sm text-gray-600">Amount</label>
                                    <input
                                        type="textarea"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Amount"
                                        value={data?.amount || "-"}
                                    readOnly
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-600">no of PREVENTIVE VISITS</label>
                                    <input
                                        type="textarea"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter no of PREVENTIVE VISITS"
                                        value={data?.preventive_visits || "-"}
                                    readOnly
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-600">no of Corective VISITS</label>
                                    <input
                                        type="textarea"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        value={data?.corrective_visits  || "-"}
                                    readOnly
                                    />
                                </div>
                            </div>

                       

                          
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default MaintainaceView;
