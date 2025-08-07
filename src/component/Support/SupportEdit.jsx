import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI, editTechnicianAPI, getAllTechnicianAPI, getCurrentTechnicianAPI } from "../../api_services/technicianService";
import Swal from "sweetalert2";
import { editSupportAPI, getCurrentSupportAPI } from "../../api_services/supportService";


const SupportEdit = ({ isOpen, setIsOpen, currentSupportId, setCurrentSupportId }) => {
    console.log("Support Id", currentSupportId);
   
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",

    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        let newErrors = {};
        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
        if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format.";
        if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Invalid phone number.";
        if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
        if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "Passwords do not match.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let id = currentSupportId;
        if (validateForm()) {
            const data = {
                call_support_name: formData.fullName,
                email: formData.email,
                mobile_number: formData.phone,
                password: formData.password,
                status:1,
                password_confirmation : formData.confirmPassword
            };
            console.log("Formatted Data successfully--->", formData);
            const response = await editSupportAPI(data, id);
            console.log("final response", response);

            if (response.status == 200) {
                Swal.fire({
                    title: `Success`,
                    text: "Support Info Edit Successfully",
                    icon: "success",
                    draggable: true,
                });
            } else {
                Swal.fire({
                    text: `${response.response.data.errors.mobile_number[0]}`,
                    icon: "error",
                    draggable: true,
                });
            }
            setIsOpen(false);
            setCurrentSupportId(null);
            setFormData({
                fullName: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",

            });
        }
    };

    const fetchCurrentSupportAPI = async () => {
        let id = currentSupportId;
        console.log("Current Support--->", id);
        const response = await getCurrentSupportAPI(id);
        console.log("Response", response);
        if (response.status == 200) {
            setFormData({
                fullName: response.data.call_support_name,
                email: response.data.email,
                phone: response.data.mobile_number,
                password: response.data.password,
                confirmPassword: response.data.password_confirmation

            });
        }
    };
    useEffect(() => {
        fetchCurrentSupportAPI();
    }, [currentSupportId]);
    return (
        <>
            {isOpen && (
        <div className="flex fixed inset-0 z-50 justify-center items-center p-4 w-screen h-full bg-black bg-opacity-50 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative p-6 w-full max-w-lg bg-white rounded-lg shadow-lg"
                    >
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setCurrentSupportId(null);
                            }}
                            className="absolute -top-3 -right-3 p-2 text-gray-800 bg-white rounded-md shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-xl font-medium text-center text-gray-800">Edit Support</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
                            onSubmit={handleSubmit}
                        >
                            {/* Full Name */}

                            <div>
                                <label className="block text-sm text-gray-600">Full Name</label>
                                <input
                                    type="text"
                                    className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter full name"
                                    value={formData.fullName}
                                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                />
                                {errors.fullName && <p className="text-xs text-red-500">{errors.fullName}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm text-gray-600">Email</label>
                                <input
                                    type="email"
                                    className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                            </div>
                            <div>
                                    <label className="block text-sm text-gray-600">Mobile Number</label>
                                    <input
                                        type="tel"
                                        className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter phone number"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                                </div>
                          

                            {/* Password & Confirm Password */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="relative">
                                    <label className="block text-sm text-gray-600">Password</label>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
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
                                </div>

                                <div className="relative">
                                    <label className="block text-sm text-gray-600">Confirm Password</label>
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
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
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4 justify-center mt-4">
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-white rounded-md bg-primary"
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    className="px-4 py-2 text-gray-700 bg-gray-300 rounded-md"
                                    onClick={() => {
                                        setIsOpen(false);
                                        setCurrentSupportId(null);
                                    }}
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

export default SupportEdit;
