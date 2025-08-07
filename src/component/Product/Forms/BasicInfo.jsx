import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";
import { getProductTypeAPI } from '../../../api_services/productTypeService';

const BasicInfo = ({ data, updateData, errors = {} }) => {
  const [productType, setProductType] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateData({ [name]: value });
  };

  const fetchData = async () => {
    try {
      const response = await getProductTypeAPI();
      setProductType(response.data.data);
    } catch (error) {
      // Optionally show a UI error if needed
      setProductType([]);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 gap-4 w-full sm:grid-cols-2"
    >
      {/* Product Name */}
      <div className="col-span-2 mb-4 w-full">
        <label className="block text-sm text-gray-600" htmlFor="product_name">
          Product Name
        </label>
        <input
          type="text"
          id="product_name"
          name="product_name"
          value={data.product_name}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter product name"
        />
        {errors.product_name && (
          <div className="mt-1 text-xs text-red-600">{errors.product_name}</div>
        )}
      </div>

      {/* Product Type */}
      <div className="col-span-2 mb-4 w-full sm:col-span-1">
        <label className="block text-sm text-gray-600" htmlFor="product_type_id">
          Product Type
        </label>
        <select
          id="product_type_id"
          name="product_type_id"
          value={data.product_type_id}
          onChange={handleChange}
          className="w-full px-2 py-1.5 border border-gray-300 rounded text-gray-600 text-sm"
        >
          <option value="">Select Product Type</option>
          {productType?.map((pt) => (
            <option key={pt.id} value={pt.id}>
              {pt.product_type_name}
            </option>
          ))}
        </select>
        {errors.product_type_id && (
          <div className="mt-1 text-xs text-red-600">{errors.product_type_id}</div>
        )}
      </div>

      {/* Warranty */}
      <div className="mb-4 w-full sm:col-span-1">
        <label className="block text-sm text-gray-600" htmlFor="warranty">
          Warranty
        </label>
        <input
          type="text"
          id="warranty"
          name="warranty"
          value={data.warranty}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter warranty details"
        />
        {errors.warranty && (
          <div className="mt-1 text-xs text-red-600">{errors.warranty}</div>
        )}
      </div>

      {/* Size */}
      <div className="mb-4 w-full sm:col-span-1">
        <label className="block text-sm text-gray-600" htmlFor="size">
          Size
        </label>
        <input
          type="text"
          id="size"
          name="size"
          value={data.size}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter size details"
        />
        {errors.size && (
          <div className="mt-1 text-xs text-red-600">{errors.size}</div>
        )}
      </div>

      {/* Line */}
      <div className="mb-4 w-full sm:col-span-1">
        <label className="block text-sm text-gray-600" htmlFor="minimum_line">
          Line
        </label>
        <input
          type="text"
          id="minimum_line"
          name="minimum_line"
          value={data.minimum_line}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter line details"
        />
        {errors.minimum_line && (
          <div className="mt-1 text-xs text-red-600">{errors.minimum_line}</div>
        )}
      </div>

      {/* Weight */}
      <div className="mb-4 w-full sm:col-span-1">
        <label className="block text-sm text-gray-600" htmlFor="weight">
          Weight
        </label>
        <input
          type="text"
          id="weight"
          name="weight"
          value={data.weight}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter weight"
        />
        {errors.weight && (
          <div className="mt-1 text-xs text-red-600">{errors.weight}</div>
        )}
      </div>

      {/* Body Design */}
      <div className="col-span-2 w-full">
        <label className="block text-sm text-gray-600" htmlFor="body_design">
          Body Design
        </label>
        <textarea
          id="body_design"
          name="body_design"
          value={data.body_design}
          onChange={handleChange}
          className="px-3 py-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
          rows="3"
          placeholder="Describe the body design"
        ></textarea>
        {errors.body_design && (
          <div className="mt-1 text-xs text-red-600">{errors.body_design}</div>
        )}
      </div>
    </motion.div>
  );
};

export default BasicInfo;
