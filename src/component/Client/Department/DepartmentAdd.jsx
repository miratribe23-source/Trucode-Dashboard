import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { addDepartmentAPI, getClientBranchesAPI } from "../../../api_services/departmentService";
import { motion} from 'framer-motion'
import { IoMdClose } from "react-icons/io";
const DepartmentAdd = ({isOpen, setIsOpen,setFetchDeptAgain}) => {
  const location = useLocation();
  const client_id = location?.pathname?.split('/')[2];

  const [formData, setFormData] = useState({
    client_id: Number(client_id) || "",
    branch_id: "",
    dpoc_name: "",
    dpoc_mobile_number: "",
    dpoc_email: "",
    department_name: "",
    status: 1,
  });

  const [branches, setBranches] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
   
    fetchBranches(client_id);
  }, [client_id]);

  const fetchBranches = async (client_id) => {
    try {
        let id = client_id;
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
    if (!formData.dpoc_mobile_number.match(/^\d{10,12}$/))
      newErrors.dpoc_mobile_number = "Mobile Number must be exactly 10 digits.";
    if (!formData.dpoc_email.match(/^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/))
      newErrors.dpoc_email = "Enter a valid email";
    if (!formData.department_name)
      newErrors.department_name = "Department Name is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
     const { name, value } = e.target;

     if (name === "dpoc_mobile_number") {
    const numericValue = value.replace(/\D/g, ""); // \D matches anything that's not a digit
    if (numericValue.length <= 10) {
      setFormData({ ...formData, [name]: numericValue });
    }
  }
  else{
    setFormData({ ...formData, [e.target.name]: e.target.value });


  }
      
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
    let data = formData;
    data.branch_id = Number(formData.branch_id);

     console.log("eeeeeeeeeeeeeeee",data)
      const response = await addDepartmentAPI(data); // Replace with your API
      if(response.status = 201){
        setFetchDeptAgain((prev)=>!prev);
        Swal.fire("Success", "Department added successfully!", "success");
        setFormData({
          client_id: client_id || "",
          branch_id: "",
          dpoc_name: "",
          dpoc_mobile_number: "",
          dpoc_email: "",
          department_name: "",
          status: 1,
        });
        setIsOpen(false);
      }
      else{
        Swal.fire({
            text: `${response.response.data.errors.mobile_number[0]}`,
            icon: "error",
            draggable: true,
        });
      }
     
    } catch (error) {
      console.error("Error adding department:", error);
      Swal.fire("Error", "Failed to add department", "error");
    }
  };

  return (
    <>
    {isOpen && (
        // <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 backdrop-blur-md z-50  p-4 ">
        <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50 p-4">

          
            <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
            >      <button
            onClick={() => {
                setIsOpen(false);
            }}
            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
        >
            <IoMdClose />
        </button>
        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Create Department</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Branch</label>
          <select
            name="branch_id"
            value={formData.branch_id}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Select Branch</option>
            {branches?.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.branch_name}
              </option>
            ))}
          </select>
          {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-600">Department Name</label>
          <input
            type="text"
            name="department_name"
            value={formData.department_name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.department_name && (
            <p className="text-red-500">{errors.department_name}</p>
          )}
        </div>


        <div>
          <label className="block text-sm text-gray-600">Department Point Of Contact Name</label>
          <input
            type="text"
            name="dpoc_name"
            value={formData.dpoc_name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.dpoc_name && <p className="text-red-500">{errors.dpoc_name}</p>}
        </div>

        <div>
          <label className="block text-sm text-gray-600">Department Point Of Contact Mobile Number</label>
          <input
            type="text"
            name="dpoc_mobile_number"
            value={formData.dpoc_mobile_number}
            onChange={handleChange}
             maxLength="10"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.dpoc_mobile_number && (
            <p className="text-red-500">{errors.dpoc_mobile_number}</p>
          )}
        </div>

        <div>
          <label className="block text-sm text-gray-600">Department Point Of Contact Email</label>
          <input
            type="email"
            name="dpoc_email"
            value={formData.dpoc_email}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.dpoc_email && <p className="text-red-500">{errors.dpoc_email}</p>}
        </div>

        

        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary"
        >
          Add Department
        </button>
      </form>
    </motion.div>
    </div>)}
    </>
  );
};

export default DepartmentAdd;
