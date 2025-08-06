import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { useLocation } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { getClientBranchesAPI } from '../../../api_services/departmentService';



const EditPrinter = ({isOpen,setEditPrinterForm}) => {

      // ✅ State for form data
      const location = useLocation();
            const client_id = location?.pathname?.split('/')[2];
            
      const [branches,setBranches]=useState();
      const [departments,setDepartments]=useState()
      const [products,setProducts]=useState()


      const [formData, setFormData] = useState({
        client_id: parseInt(client_id, 10) || 0, // Convert to integer, default to 0 if NaN
        branch_id: "",
        department_id: "",
        product_id: "",
        product_invoice_number: "",
        unique_code: "",
        purchase_date: "",
        status:1,
      });
      
      const handleSubmit=()=>{

      }
      // ✅ State for errors
        const [errors, setErrors] = useState({});

        // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
        ...prev,
        [name]: ["client_id", "branch_id", "department_id", "product_id"].includes(name)
            ? parseInt(value, 10) || 0  // Convert only numeric fields
            : value,
    }));
};

const fetchBranches=async()=>{
  console.log("fetching branches in edit printer ")
    try {
              let id = client_id;
              console.log("ID", id);
              const response = await getClientBranchesAPI(id); // Replace with your API
              console.log("Client Branches", response.data.branches);
              setBranches(response.data.branches);
          } catch (error) {
              console.error("Error fetching branches:", error);
          }
}


const fetchDepartments=async()=>{
  try {
    
  } catch (error) {
    
  }
}

useEffect(() => {
  if (formData.branch_id) {
    fetchDepartments();
  }
}, [formData.branch_id]);   


useEffect(() => {
console.log("Client ID in useEffect:", client_id);

  if (client_id) {
      fetchBranches();
  }
}, [client_id]);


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
                {/* Close Button */}
                <button
                  onClick={() => setEditPrinterForm(false)}
                  className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                >
                  <IoMdClose />
                </button>
    
                <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Edit Printer</h2>
    
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Branch */}
    
            <div>
              <label className="block text-gray-700">Branch</label>
              <select
                name="branch_id"
                value={formData.branch_id}
                onChange={handleChange}
                className="w-full p-2 border rounded"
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
    
                  {/* DPOC Name departments */}
                  <div>
      <label className="block text-gray-700">Department</label>
      <select
        name="department_id"
        value={formData.department_id}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      >
        <option value="">Select Department</option>
        {departments?.map((dept) => ( 
          <option key={dept.id} value={dept.id}> 
            {dept.department_name} 
          </option>
        ))}
      </select>
      {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>}
    </div>
    
    {/* this is for the product dropdown (products are department wise ) */}
    
    <div>
      <label className="block text-gray-700">Product</label>
      <select
        name="product_id"
        value={formData.product_id}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      >
        <option value="">Select Product</option>
        {products?.map((product) => ( 
          <option key={product.id} value={product.id}> 
            {product.product_name} 
          </option>
        ))}
      </select>
      {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>}
    </div>
    
    
    
    
                  {/* DPOC Invoice number  */}
                  <div>
                    <label className="block text-gray-700">Product Invoice Number</label>
                    <input
                      type="text"
                      name="product_invoice_number"
                      value={formData.product_invoice_number}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                    />
                    {/* {errors.dpoc_mobile_number && <p className="text-red-500">{errors.dpoc_mobile_number}</p>} */}
                  </div>
    
    
                  {/* Unique code */}
                  <div>
                    <label className="block text-gray-700">Unique Code </label>
                    <input
                      type="text"
                      name="unique_code"
                      value={formData.unique_code}
                      onChange={handleChange}
                      className="w-full p-2 border rounded"
                    />
                    {/* {errors.dpoc_email && <p className="text-red-500">{errors.dpoc_email}</p>} */}
                  </div>
    
                  {/* Department Date */}
                  <div>
            <label className="block text-gray-700">Select Date</label>
            <DatePicker
      selected={formData.purchase_date ? new Date(formData.purchase_date) : null}
      onChange={(date) =>
        setFormData((prev) => ({
          ...prev,
          purchase_date: date ? format(date, "yyyy-MM-dd") : "",
        }))
      }
      className="w-full p-2 border rounded bg-white"
      dateFormat="yyyy-MM-dd"
      placeholderText="Select a date"
    />
      {errors.date && <p className="text-red-500">{errors.date}</p>}
    </div>
                 
    
                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-2 rounded hover:bg-primary"
                  >
                    Edit Printer
                  </button>
                </form>
              </motion.div>
            </div>
          )}
      
    </>
  )
}

export default EditPrinter
