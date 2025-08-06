import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { IoEye } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import Swal from "sweetalert2";
import { getAllProductsAPI } from "../../../api_services/productService";
import { postAssignPrinter } from "../../../api_services/assignIssueProductService";


const AssignPrinter = ({ isOpen, setIsOpen, currentIssue, setCurrentIssue }) => {
    const [dropDownOpen, setIsDropDownOpen] = useState(false);
    const [products, setProducts] = useState();
    const [formData, setFormData] = useState({
        product_id:""
      });
      const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      };
    const fetchProducts = async (client_id) => {
        try {
            let id = client_id;
          const response = await getAllProductsAPI(id); // Replace with your API
          console.log("Products", response.data.data);
          setProducts(response.data.data);
        } catch (error) {
          console.error("Error fetching products:", error);
        }
      };

      const handleSubmit = async(e) =>{
        e.preventDefault();
        if(formData.product_id.length <=0){
            Swal.fire({
                text: "Select a product",
                icon: "error",
                draggable: true,
            });
            return;
        }
        if(!currentIssue){
            Swal.fire({
                text: "Something Went Wrong",
                icon: "error",
                draggable: true,
            });
            return;
        }

        const data = {
            issue_id : parseInt(currentIssue),
            product_id: parseInt(formData.product_id)
        }
        const response = await postAssignPrinter(data);
        console.log(response);
        if(response.status = 201){
              Swal.fire("Success", "Issue Assigned to Printer successfully!", "success");
             setFormData({
             product_id: "",
            });
            setIsOpen(false);s
          }
          else{
            Swal.fire({
                text: `${response.response.data.errors}`,
                icon: "error",
                draggable: true,
            });
          }
      }
   
     
      useEffect(()=>{
        fetchProducts();
      },[])
    
    return (
        <>
            {isOpen && (
                <div  className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4">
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
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Assign Issue To Printer</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
                            onSubmit={handleSubmit}
                        >
                           <div>
          <label className="block text-gray-700">Products</label>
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
          {/* {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>} */}
        </div>
        <button
          type="submit"
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary"
        >
Assign        </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default AssignPrinter;
