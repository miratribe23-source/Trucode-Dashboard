import React from 'react';
import { motion } from "framer-motion";

const OutputSection = ({ data, updateData, label}) => {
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
        {/* Maximum Printing Speed */}
        <div>
          <label className="block text-sm text-gray-600">Maximum Printing Speed</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter speed"
            value={data.maximum_printing_speed}
          name="maximum_printing_speed"
          onChange={handleChange}

          />
        </div>

        {/* Throw Distance */}
        <div>
          <label className="block text-sm text-gray-600">Throw Distance</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter throw distance"
            value={data.throw_distance}
          name="throw_distance"
          onChange={handleChange}

          />
        </div>

        {/* Printing Lines */}
        

        {/* Dot Lines */}
        <div>
          <label className="block text-sm text-gray-600">Dot Lines</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter dot lines"
            value={data.dot_size}
          name="dot_size"
          onChange={handleChange}

          />
        </div>

        {/* Marking Length */}
        <div>
          <label className="block text-sm text-gray-600">Marking Length</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter marking length"
            value={data.marking_length}
          name="marking_length"
          onChange={handleChange}

          />
        </div>

        {/* Minimum Line */}
        <div>
          <label className="block text-sm text-gray-600">Minimum Line</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter minimum line"
            value={data.minimum_line}
          name="minimum_line"
          onChange={handleChange}

          />
        </div>

        {/* Print Delays */}
        <div>
          <label className="block text-sm text-gray-600">Print Delays</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter print delays"
            value={data.print_delay}
          name="print_delay"
          onChange={handleChange}

          />
        </div>

        {/* Ink/Mark Type */}
        <div>
          <label className="block text-sm text-gray-600">Ink/Mark Type</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter ink/mark type"
            value={data.ink_marking_type}
          name="ink_marking_type"
          onChange={handleChange}

          />
        </div>

        {/* Marking Area */}
        <div>
          <label className="block text-sm text-gray-600">Marking Area</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter marking area"
            value={data.marking_area}
          name="marking_area"
          onChange={handleChange}

          />
        </div>

        {/* Printer Dimensions */}
        <div>
          <label className="block text-sm text-gray-600">Printer Dimensions</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter printer dimensions"
            value={data.printed_dimension}
          name="printed_dimension"
          onChange={handleChange}

          />
        </div>
      </motion.div>
  );
};

export default OutputSection;


{/* <div>
          <label className="block text-sm text-gray-600">Printing Lines</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter printing lines"
          />
        </div> */}