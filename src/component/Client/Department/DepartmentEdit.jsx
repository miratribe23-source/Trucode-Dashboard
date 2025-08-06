import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { addDepartmentAPI, editDepartmentAPI, getClientBranchesAPI, getCurrentDepartmentAPI } from "../../../api_services/departmentService";
import { motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
const DepartmentEdit = ({ isOpen, setIsOpen, currentDepartmentId, setCurrentDepartmentId }) => {
    const location = useLocation();
    const client_id = location?.pathname?.split("/")[2];
    const [deptId, setDeptId] = useState();
    const [currentState, setCurrentState] = useState();
    const [formData, setFormData] = useState({
        client_id: client_id || "",
        dpoc_name: "",
        dpoc_email: "",
        dpoc_mobile_number: "",
        department_name: "",
        branch_id: "",
    });

    const [branches, setBranches] = useState([]);
    const [errors, setErrors] = useState({});

    const fetchBranches = async (client_id) => {
        try {
            let id = client_id;
            console.log("ID", id);
            const response = await getClientBranchesAPI(id); // Replace with your API
            console.log("Client Branches", response.data.branches);
            setBranches(response.data.branches);
        } catch (error) {
            console.error("Error fetching branches:", error);
        }
    };

    const validateForm = () => {
        let newErrors = {};
        if (!formData.branch_id) newErrors.branch_id = "Branch is required";
        if (!formData.dpoc_name) newErrors.dpoc_name = "DPOC Name is required";
        if (!formData.dpoc_mobile_number.match(/^\d{10,12}$/)) newErrors.dpoc_mobile_number = "Enter a valid mobile number";
        if (!formData.dpoc_email.match(/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/)) newErrors.dpoc_email = "Enter a valid email";
        if (!formData.department_name) newErrors.department_name = "Department Name is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        console.log("single ");
        e.preventDefault();
        if (!validateForm()) return;
        let id = deptId;

        try {
            console.log("double", formData, currentState);
            const changedFields = Object.keys(formData).reduce((acc, key) => {
                if (formData[key] !== currentState[0][key]) {
                    if(key==='branch_id'){
                      acc[key] = Number(formData[key]);
                    }else{
                      acc[key] = formData[key];
                    }
                }
                return acc;
            }, {});

            const data = { ...changedFields };
            console.log("caution before submitting...", data, id, currentDepartmentId);
            const response = await editDepartmentAPI(formData, id); // Replace with your API
            console.log("ReSP",response);
            if (response.status = 201) {
                Swal.fire("Success", "Department Updated  successfully!", "success");
                setFormData({
                    client_id: Number(client_id) || "",
                    branch_id: "",
                    dpoc_name: "",
                    dpoc_mobile_number: "",
                    dpoc_email: "",
                    department_name: "",
                });
                setIsOpen(false);
                setCurrentDepartmentId(null);
            } 
            else {
                Swal.fire({
                    text: `${response.response.data.errors.mobile_number[0]}`,
                    icon: "error",
                    draggable: true,
                });
            }
        } catch (error) {
            console.error("Error adding department:", error.message);
            Swal.fire("Error", "Failed to add department", "error");
        }
    };
    const fetchCurrentDepartmentAPI = async (currentDepartmentId) => {
        let id = currentDepartmentId;
        console.log("Current Department--->", id);
        const response = await getCurrentDepartmentAPI(id);
        console.log("Response of department is here--->>>>", response.data);
        if (response.status == 200) {
            setFormData({
                client_id: response.data.client_id || "",
                branch_id: response.data.branch_id || "",
                dpoc_name: response.data.dpoc_name || "",
                dpoc_mobile_number: response.data.dpoc_mobile_number || "",
                dpoc_email: response.data.dpoc_email || "",
                department_name: response.data.department_name || "",
            });
            let current_data = [
                {
                    client_id: response.data.client_id || "",
                    branch_id: response.data.branch_id || "",
                    dpoc_name: response.data.dpoc_name || "",
                    dpoc_mobile_number: response.data.dpoc_mobile_number || "",
                    dpoc_email: response.data.dpoc_email || "",
                    department_name: response.data.department_name || "",
                },
            ];

            setCurrentState(current_data);
            setDeptId(response.data.id);
        }
    };

    useEffect(() => {
        fetchBranches(client_id);
    }, [client_id]);

    useEffect(() => {
        fetchCurrentDepartmentAPI(currentDepartmentId);
    }, [currentDepartmentId]);

    return (
        <>
            {isOpen && (
                // <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4">
                <div className="fixed inset-0 z-50 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
                    >
                        {" "}
                        <button
                            onClick={() => {
                                setCurrentDepartmentId(null);
                                setIsOpen(false);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Edit Department</h2>
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            <div>
                                <label className="block text-gray-700">Branch</label>
                                <select
                                    name="branch_id"
                                    value={formData?.branch_id}
                                    onChange={handleChange}
                                    className="w-full rounded border p-2"
                                >
                                    <option value="">Select Branch</option>
                                    {branches?.map((branch) => (
                                        <option
                                            key={branch.id}
                                            value={branch.id}
                                        >
                                            {branch.branch_name}
                                        </option>
                                    ))}
                                </select>
                                {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>}
                            </div>

                            <div>
                                <label className="block text-gray-700">DPOC Name</label>
                                <input
                                    type="text"
                                    name="dpoc_name"
                                    value={formData?.dpoc_name}
                                    onChange={handleChange}
                                    className="w-full rounded border p-2"
                                />
                                {errors.dpoc_name && <p className="text-red-500">{errors.dpoc_name}</p>}
                            </div>

                            <div>
                                <label className="block text-gray-700">DPOC Mobile Number</label>
                                <input
                                    type="text"
                                    name="dpoc_mobile_number"
                                    value={formData?.dpoc_mobile_number}
                                    onChange={handleChange}
                                    className="w-full rounded border p-2"
                                />
                                {errors.dpoc_mobile_number && <p className="text-red-500">{errors.dpoc_mobile_number}</p>}
                            </div>

                            <div>
                                <label className="block text-gray-700">DPOC Email</label>
                                <input
                                    type="email"
                                    name="dpoc_email"
                                    value={formData?.dpoc_email}
                                    onChange={handleChange}
                                    className="w-full rounded border p-2"
                                />
                                {errors.dpoc_email && <p className="text-red-500">{errors.dpoc_email}</p>}
                            </div>

                            <div>
                                <label className="block text-gray-700">Department Name</label>
                                <input
                                    type="text"
                                    name="department_name"
                                    value={formData?.department_name}
                                    onChange={handleChange}
                                    className="w-full rounded border p-2"
                                />
                                {errors.department_name && <p className="text-red-500">{errors.department_name}</p>}
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded bg-primary py-2 text-white hover:bg-primary"
                            >
                                Edit Department
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default DepartmentEdit;
