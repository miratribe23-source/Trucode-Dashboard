import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { addTechnicianAPI } from "../../api_services/technicianService";
import Swal from "sweetalert2";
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

const SlidingTechnicianAdd = ({ isOpen, setIsOpen }) => {
    const [dropDownOpen, setIsDropDownOpen] = useState(false);
    const [selectedDistrict, setSelectedDistrict] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

    const dist = async () => {
        try {
            const response = await axios.get("https://api.indiadistricts.com/districts");
            console.log("Districts", response);
        } catch (err) {
            console.log("Error", err);
        }
    };
    const filteredDistricts = districts.filter((district) => district.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleSelect = (district) => {
        setSelectedDistrict(district);
        setIsDropDownOpen(false); // Close dropdown after selection
        setSearchQuery(""); // Reset search input
    };
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        pincode: "",
        phone: "",
        password: "",
        district: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const validateForm = () => {
        let newErrors = {};
        if (!formData.district.trim()) newErrors.district = "District is required.";

        if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
        if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email format.";
        if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = "Pincode must be exactly 6 digits.";
        if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Invalid phone number.";
        if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
        if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "Passwords do not match.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            const data = {
                full_name: formData.fullName,
                email: formData.email,
                mobile_number: formData.phone,
                district: formData.district,
                technicians_area_pin_code: formData.pincode,
                password: formData.password,
                password_confirmation: formData.confirmPassword,
            };
            console.log("Formatted Data successfully--->", formData);
            const response = await addTechnicianAPI(data);
            console.log("final response", response);

            if (response.status == 201) {
                Swal.fire({
                    title: `Success`,
                    text: "Technician Added Successfully",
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
            setFormData({
                fullName: "",
                email: "",
                pincode: "",
                phone: "",
                password: "",
                district: "",
                confirmPassword: "",
            });
        }
    };

    useEffect(() => {
        dist();
    }, []);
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
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Create Technician</h2>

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
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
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
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                                {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                            </div>
                            <div className="text-gray-600">
                                {/* Label */}
                                <label className="block text-sm text-gray-600">District</label>

                                {/* Dropdown Button */}
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                                    onClick={() => setIsDropDownOpen(!dropDownOpen)}
                                >
                                    {formData.district ?         formData.district
                                    : 
                                        "Search & select a district"
                                    }
                                    {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                </button>

                                {/* Dropdown List */}
                                {dropDownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ type: "spring", stiffness: 150 }}
                                        className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                                    >
                                        {/* Search Field */}
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                        />
<div
                                                    
                                                    className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                                    onClick={() => {
                                                        setFormData({ ...formData, district: "" });
                                                        setIsDropDownOpen(false);
                                                        setSearchQuery("");
                                                    }}
                                                >
                                                  District
                                                </div>
                                        {/* District List */}
                                        {filteredDistricts.length > 0 ? (
                                            filteredDistricts.map((district) => (
                                                <div
                                                    key={district}
                                                    className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                                    onClick={() => {
                                                        setFormData({ ...formData, district: district });
                                                        setIsDropDownOpen(false);
                                                        setSearchQuery("");
                                                    }}
                                                >
                                                    {district}
                                                </div>
                                            ))
                                        ) : (
                                            <p className="px-3 py-2 text-sm text-gray-500">No results found</p>
                                        )}
                                    </motion.div>
                                )}
                                {errors.district && <p className="text-xs text-red-500">{errors.district}</p>}
                            </div>
                            {/* Pincode & Phone */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm text-gray-600">Pincode</label>
                                    <input
                                        type="number"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter pincode"
                                        value={formData.pincode}
                                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                    />
                                    {errors.pincode && <p className="text-xs text-red-500">{errors.pincode}</p>}
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-600">Mobile Number</label>
                                    <input
                                        type="tel"
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter phone number"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                                </div>
                            </div>

                            {/* Password & Confirm Password */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="relative">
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
                                </div>

                                <div className="relative">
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
                                </div>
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

export default SlidingTechnicianAdd;
