import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI } from "../../api_services/technicianService";
import Swal from "sweetalert2";
import { fetchPriorityDataAPI } from "../../api_services/priorityService";
import { useLocation, useNavigate } from "react-router-dom";
import { postPriorityDataAPI } from "../../api_services/assignTicketService";


const AssignTicketForm = ({ isOpen, setIsOpen, technicianId, setTechnicianId ,DataNotification}) => {
    const location = useLocation();
    const navigate=useNavigate()
console.log("7777777777777",DataNotification)
    const [priorityData,setPriorityData] = useState();
    const [formData, setFormData] = useState({
        priority: "",
        technician_service_date:""
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        let newErrors = {};
        if (!formData.technician_service_date) newErrors.technician_service_date = "Techninican Service Date is required.";
        if (!formData.priority) newErrors.priority = "Technician Priority is required.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log("Form Data --->", formData);
            const ticket_id = location.pathname.split("/")[2];
            console.log("Ticket id", ticket_id);
            const data = {
                ticket_id: parseInt(ticket_id),
                technician_id: technicianId,
                technician_service_date: formData.technician_service_date,
                priority: formData.priority,
                technician_assign_status: "Not Accepted",
                rejected_reason: "",
            };
            console.log("Formatted Data successfully--->", data);
            const response = await postPriorityDataAPI(data);
            // const response = await addTechnicianAPI(data);
            // console.log("final response", response);

            if (response.status == 201) {
                Swal.fire({
                    title: `Success`,
                   text: `Ticket number #${DataNotification.ticketNumber} has been assigned to technician ${DataNotification.technicianName}.`,

                    icon: "success",
                    draggable: true,
                });
                navigate(-1);
            } else {
                console.log(response)
                Swal.fire({
                    title: `Error`,
                    text: "Failed to Assign Techcian",
                    icon: "error",
                    draggable: true,
                });
            }
            setIsOpen(false);
            setFormData({
                priority: "",
                technician_service_date:""
            });
        }
    };

    const fetchData = async() =>{
        try{
            const response = await fetchPriorityDataAPI();
            console.log("Response--->", response.data.data);
            setPriorityData(response.data.data);
        }catch(error){
            console.log("Error--->", error);
        }
    }

    useEffect(()=>{
        fetchData();
    },[])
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
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Assign Technician</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
                            onSubmit={handleSubmit}
                        >
                            {/* Full Name */}

                            <div>
                                <label className="block text-sm text-gray-600">Technician service date</label>
                                <input
                                    type="date"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter date"
                                    value={formData.technician_service_date}
                                    onChange={(e) => setFormData({ ...formData, technician_service_date: e.target.value })}
                                />
                                {errors.technician_service_date && <p className="text-xs text-red-500">{errors.technician_service_date}</p>}
                            </div>

                            {/* Email */}
                            <div>
                            <label className="block text-sm text-gray-700">Priority</label>
                            <select
                                name="branch_id"
                                value={formData.priority}
                                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Priority</option>
                                {priorityData && priorityData?.map((priority) => (
                                    <option
                                        key={priority.priority_name}
                                        value={priority.priority_name}
                                    >
                                        {priority.priority_name}
                                    </option>
                                ))}
                            </select>
                            {errors.priority && <p className="text-xs text-red-500">{errors.priority}</p>} 

                        </div>
                           
                            

                            {/* Buttons */}
                            <div className="mt-4 flex justify-center gap-4">
                                <button
                                    type="submit"
                                    className="rounded-md bg-primary px-4 py-2 text-white"
                                >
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
    );
};

export default AssignTicketForm;
