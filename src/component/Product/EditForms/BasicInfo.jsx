import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { getProductTypeAPI } from '../../../api_services/productTypeService';

const BasicInfo = ({ data, updateData, label}) => {
  const [productType, setProductType] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log("eww", name, value);
    updateData({ [name]: value });
};

const fetchData = async() =>{
  try {
    const response = await getProductTypeAPI();
    console.log("Client Branches", response.data.data);
    setProductType(response.data.data);
} catch (error) {
    console.error("Error fetching branches:", error);
}
}

useEffect(()=>{
  fetchData();
},[])
  return (
    <motion.div// Remount component on step change
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }} className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">

      {/* Name Field */}
      <div className="w-full mb-4">
        <label className="block text-sm text-gray-600">Product Name</label>
        <input
          type="text"
          value={data.product_name}
          name="product_name"
    onChange={handleChange}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter product name"
        />
      </div>

      {/* Printer Type & Warranty (Responsive: Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        {/* <div className="w-full">
          <label className="block text-sm text-gray-600">Printer Type</label>
          <input
            type="text"
            value={data.product_type}
            name="product_type"
            onChange={handleChange}

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter printer type"
          />
        </div> */}
        <div className="w-full">
        <label className="block text-sm text-gray-600">Product Name</label>
          <select
            name="product_type_id"
            value={data.product_type_id}
            onChange={handleChange}
            className="w-full px-2 py-1.5 border border-gray-300 rounded text-gray-600 text-sm"
          >
            <option value="">Select Printer Type</option>
            {productType?.map((pt) => (
              <option key={pt.id} value={pt.id}>
                {pt.product_type_name}
              </option>
            ))}
          </select>
        </div>

      </div>
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Warranty</label>
          <input
            type="text"
            value={data.warranty}
            name="warranty"
            onChange={handleChange}

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter warranty details"
          />
        </div>
        <div className="w-full sm:w-1/2">
   <label className="block text-sm text-gray-600">Size</label>
   <input
     type="text"
     value={data.size}
     name="size"
     onChange={handleChange}

     className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
     placeholder="Enter size details"
   />
 </div>
      </div>
      {/* Line & Weight (Responsive: Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Line</label>
          <input
            type="text"
            value={data.minimum_line}
            name="minimum_line"
            onChange={handleChange}

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter line details"
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Weight</label>
          <input
            type="text"
            value={data.weight}
            name="weight"
            onChange={handleChange}

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter weight"
          />
        </div>
      </div>
 
      {/* Body Design (Textarea) */}
      <div className="w-full">
        <label className="block text-sm text-gray-600">Body Design</label>
        <textarea
         value={data.body_design}
         name="body_design"
         onChange={handleChange}

          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          rows="3"
          placeholder="Describe the body design"
        ></textarea>
      </div>

    </motion.div>
  );
};

export default BasicInfo;
