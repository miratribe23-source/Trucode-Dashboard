import React from 'react';
import { motion } from "framer-motion";

const AdditionalInfo = ({ data, updateData, label}) => {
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
        {/* Maintenance */}
        <div>
          <label className="block text-sm text-gray-600">Maintenance</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter maintenance details"
            value={data.maintainance}
          name="maintainance"
              onChange={handleChange}
/>
        </div>

        {/* Mode */}
        <div>
          <label className="block text-sm text-gray-600">Mode</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter mode"
            value={data.mode}
          name="mode"
          onChange={handleChange}

          />
        </div>

        {/* Consumable */}
        <div>
          <label className="block text-sm text-gray-600">Consumable</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter consumable details"
            value={data.consumable}
          name="consumable"
          onChange={handleChange}
          />
        </div>

        {/* Source Life */}
        <div>
          <label className="block text-sm text-gray-600">Source Life</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter source life"
            value={data.source_life}
          name="source_life"
          onChange={handleChange}

          />
        </div>

        {/* Accessories */}
        <div>
          <label className="block text-sm text-gray-600">Accessories</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter accessories"
            value={data.accessories}
          name="accessories"
          onChange={handleChange}

          />
        </div>

        {/* Umbilical Tube Length */}
        <div>
          <label className="block text-sm text-gray-600">Umbilical Tube Length</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter umbilical tube length"
            value={data.umbilical_tube_length}
          name="umbilical_tube_length"
          onChange={handleChange}

          />
        </div>

        {/* Self */}
        

        {/* Message */}
        <div>
          <label className="block text-sm text-gray-600">Message</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter message"
            value={data.message}
          name="message"
          onChange={handleChange}

          />
        </div>

        {/* Message Details (Single Line, Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Message Creation</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter message creation"
            value={data.message_creation}
          name="message_creation"
          onChange={handleChange}

          />
        </div>

        {/* Automatic Date and Time */}
        <div>
          <label className="block text-sm text-gray-600">Automatic Date and Time</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter automatic date and time"
            value={data.automatic_date_time}
          name="automatic_date_time"
          onChange={handleChange}

          />
        </div>

        {/* Other Details (Text Area, Full Width) */}
       
      </motion.div>
  );
};

export default AdditionalInfo;


{/* <div>
<label className="block text-sm text-gray-600">Self</label>
<input
  type="text"
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Enter self details"
/>
</div>  */}

{/* <div className="sm:col-span-2">
<label className="block text-sm text-gray-600">Other Details</label>
<textarea
  className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Enter other details"
  value={data.product_name}
name=""
  rows="3"
></textarea>
</div> */}