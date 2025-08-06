import React from 'react';
import { motion } from "framer-motion";

const Specification = ({ data, updateData, label}) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    updateData({ [name]: value });
};
  return (
    <motion.div// Remount component on step change
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.5 }} className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="w-full">
          <label className="block text-sm text-gray-600">RAM</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter RAM details"
              value={data.ram}
              onChange={handleChange}

          name="ram"
          />
        </div>
        <div className="w-full">
          <label className="block text-sm text-gray-600">Storage</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter storage details"
              value={data.storage}
              onChange={handleChange}

          name="storage"
          />
        </div>

      {/* Processor & Screen (Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Processor</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter processor details"
              value={data.processor}
              
          name="processor"
          onChange={handleChange}

          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Screen</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter screen details"
              value={data.screen}
          name="screen"
          onChange={handleChange}

          />
        </div>
      </div>

      {/* Connectivity & Power Supply (Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Connectivity</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter connectivity details"
              value={data.connectivity}
          name="connectivity"
          onChange={handleChange}

          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Power Supply</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter power supply details"
              value={data.power_supply}
          name="power_supply"
          onChange={handleChange}

          />
        </div>
      </div>

      {/* Cooling System (Full Width) */}
      <div className="w-full">
        <label className="block text-sm text-gray-600">Cooling System</label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter cooling system details"
            value={data.cooling_system}
          name="cooling_system"
          onChange={handleChange}

        />
      </div>

    </motion.div>
  );
};

export default Specification;
