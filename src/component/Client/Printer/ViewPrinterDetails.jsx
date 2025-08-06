import React, { useEffect, useState } from 'react'
import { motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { useLocation } from 'react-router-dom';
import DatePicker from "react-datepicker";
import Swal from 'sweetalert2';
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import { getAssignPrinter, UpdateAssignPrinter } from '../../../api_services/assignIssueProductService';
import { getAllProductsAPI, getAllProductsAPIForDropdown } from '../../../api_services/productService';
const ViewPrinterDetails = ({id, isOpen, setEditPrinterForm}) => {
    // console.log("I tretertete erte9jrte ertetetrte")
    const [viewDetail, setViewDetail] = useState();
    const [printerList,setPrinterList]=useState([])
    const [printerInfo,setPrinterInfo]=useState({
      branch_id:"",
      product:"",
      product_invoice_number:"",
      unique_code:"",
      barcode_number:"",
      installation_date:"",
      purchase_date:"",
      warrentry_start_date:"",
      warrenty_end_date:"",
      amc_start_date:"",
      amc_end_date:""
    })
    const fetchData = async() => {
        try{
            const response = await getAssignPrinter(id);
            if(response.status == 200){
                setViewDetail(response.data);
                // console.log("response,data is here --->>>",response.data);
                setPrinterInfo({
                  branch_id:response.data.branch.id,
                  department_id:response.data.department_id,
                  product:response.data.product,
                  product_invoice_number:response.data.product_invoice_number,
                  unique_code:response.data.unique_code,
                  barcode_number:response.data.barcode_number,
                  installation_date:response.data.installation_date,
                  purchase_date:response.data.purchase_date,
                  warrentry_start_date:response.data.warrentry_start_date,
                  warrenty_end_date:response.data.warrentry_end_date,
                  amc_start_date:response.data.amc_start_date,
                  amc_end_date:response.data.amc_end_date

                })
            }
        }catch (error) {
            console.error("Error fetching products:", error);
        }
    }
    const fetchAllPrinters=async()=>{
      try {
        const response=await getAllProductsAPIForDropdown();
        setPrinterList(response?.data?.data?.data|| [])
      } catch (error) {
        
      }
    }

const handleChange = (e) => {
  const { name, value } = e.target;
  if (name === "product") {
    const selectedProduct = printerList.find((p) => String(p.id) === value);
    // console.log("printer", selectedProduct);

    setPrinterInfo((prev) => ({
      ...prev,
      product: selectedProduct,
    }));
  }
   else if (name === "installation_date") {
    const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
    setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  }
   else if(name==="purchase_date"){
     const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
    setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));

  }

  else if(name==="warrentry_start_date"){
     const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
    setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));

  }
  else if(name==="warrenty_end_date"){
     const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
     setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  }

   else if(name==="amc_start_date"){
     const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
     setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  }
  
   else if(name==="amc_end_date"){
     const newValue = format(value, 'yyyy-MM-dd'); // format Date to string
     setPrinterInfo((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  }

 
  
  else {
      // console.log("imadate",value)

    setPrinterInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
};
// ****************this is final submit data *********************
const handleSumbit=async(e)=>{
  try {
 
  e.preventDefault();
  // console.log("final sumbit ",printerInfo);

  const data = {
    ...printerInfo,
    product_id: printerInfo.product.id,  // overwrite product with just the id
  };
     
 
  // console.log("new final data bro-->",data);
  const response=await UpdateAssignPrinter(id,data);
  if(response.status===200){
    Swal.fire({
  icon: 'success',
  title: 'Success',
  text: 'Data updated successfully!',
});
  setEditPrinterForm(prev=>!prev)
  }
   } catch (error) {
    console.log("ppp",error);
    
  }
  
}


    useEffect(()=>{
        fetchData();
    },[id])

    useEffect(()=>{
      fetchAllPrinters()

    },[viewDetail])

    useEffect(()=>{
      

    },[viewDetail])

    // console.log("!!!!!!!!",printerInfo)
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
    
                <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Printer & Department</h2>
    
                <form   className="space-y-4 max-h-[80vh] overflow-y-auto" onSubmit={handleSumbit}>
    
            <div>
              <label className="block text-gray-700">Branch</label>
              <input
                      type="text"
                      name="branch"
                      disabled
                      value={viewDetail?.branch?.branch_name}
                      className="w-full p-2 border rounded border-gray-300"
                      onChange={handleChange}
                />
            </div>
    
                  {/* DPOC Name departments */}
                  <div>
      <label className="block text-gray-700">Department</label>
      <input
                      type="text"
                      name="branch"
                      value={viewDetail?.department?.department_name}
                      className="w-full p-2 border rounded border-gray-300"
                      disabled
                />
    </div>
    
    {/* this is for the product dropdown (products are department wise ) */}
    
    <div>
      <label className="block text-gray-700">Product</label>
       
                <select
  name="product"
  value={printerInfo.product?.id || ""}
  onChange={handleChange}
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
>
  <option value="">Select Product</option>
  {printerList?.map((product) => (
    <option key={product.id} value={product.id}>
      {product.product_name}
    </option>
  ))}
</select>

    </div>
    
    
    
    
                  {/* DPOC Invoice number  */}
                  <div>
                    <label className="block text-gray-700">Product Invoice Number</label>
                    <input
                      type="text"
                      onChange={handleChange}
                      name="product_invoice_number"
                      value={printerInfo?.product_invoice_number}
                      className="w-full p-2 border rounded border-gray-300"
                    />
                  </div>
    
    
                  {/* Unique code */}
                  <div>
                    <label className="block text-gray-700">Unique Code </label>
                    <input
                      type="text"
                      onChange={handleChange}
                      name="unique_code"
                      value={printerInfo?.unique_code}
                      className="w-full p-2 border rounded border-gray-300"
                    />
                  </div>
                  {/* Barcode number is here  */}

                    <div>
                    <label className="block text-gray-700">Barcode Number </label>
                    <input
                      type="text"
                      onChange={handleChange}
                      name="barcode_number"
                      value={printerInfo?.barcode_number}
                      className="w-full p-2 border rounded border-gray-300"
                    />
                  </div>
    
                  {/* Department Date */}

                  <div className="grid grid-cols-2 gap-4">
                            
                            {viewDetail?.installation_date &&   <div>
                                <label className="block text-sm text-gray-600">Installation Date</label>
                                <DatePicker
                               onChange={(date) =>
                              handleChange({
                            target: {
                            name: "installation_date",
                            value: date,
                              },
                               })}
                                    selected={printerInfo?.installation_date }
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    dateFormat="yyyy-MM-dd"
                                    placeholderText="Select a date"
                                />
                            </div>}
                            
                          {viewDetail?.purchase_date &&   <div>
                                <label className="block text-sm text-gray-600">Purchase Date</label>
                                <DatePicker

                                 onChange={(date) =>
                              handleChange({
                            target: {
                            name: "purchase_date",
                            value: date,
                              },
                               })}



                                    selected={printerInfo?.purchase_date }
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    dateFormat="yyyy-MM-dd"
                                    placeholderText="Select a date"
                                />
                            </div>}
                        </div>
                  <div className="grid grid-cols-2 gap-4">
                            
                                {printerInfo?.warrentry_start_date &&   <div>
                                    <label className="block text-sm text-gray-600">Warrenty Start Date</label>
                                    <DatePicker
                                     onChange={(date) =>
                              handleChange({
                            target: {
                            name: "warrentry_start_date",
                            value: date,
                              },
                               })}

                                        selected={printerInfo?.warrentry_start_date }
                                   
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                    />
                                </div>}
                              {viewDetail?.warrentry_end_date &&   <div>
                                    <label className="block text-sm text-gray-600">Warrenty End Date</label>
                                    <DatePicker
                                     onChange={(date) =>
                                    handleChange({
                                    target: {
                                    name: "warrenty_end_date",
                                    value: date,
                                    },
                                    })}
                                        selected={printerInfo?.warrenty_end_date}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                    />
                                </div>}
                            </div>


                            <div className="grid grid-cols-2 gap-4">
                            
                            {viewDetail?.amc_start_date &&   <div>
                                <label className="block text-sm text-gray-600">AMC Start Date</label>
                                <DatePicker

                                 onChange={(date) =>
                                    handleChange({
                                    target: {
                                    name: "amc_start_date",
                                    value: date,
                                    },
                                    })}
                                    selected={printerInfo?.amc_start_date}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    dateFormat="yyyy-MM-dd"
                                    placeholderText="Select a date"
                                />
                            </div>}
                          {viewDetail?.amc_end_date &&   <div>
                                <label className="block text-sm text-gray-600">AMC End Date</label>
                                <DatePicker
                                onChange={(date) =>
                                    handleChange({
                                    target: {
                                    name: "amc_end_date",
                                    value: date,
                                    },
                                    })}
                                    selected={printerInfo?.amc_end_date}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    dateFormat="yyyy-MM-dd"
                                    placeholderText="Select a date"
                                />
                            </div>}
                        </div>
                         {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full rounded bg-primary py-2 text-white hover:bg-primary"
                            >
                                Update Printer
                            </button>

                </form>
              </motion.div>
            </div>
          )}
    </>
  )
}

export default ViewPrinterDetails
