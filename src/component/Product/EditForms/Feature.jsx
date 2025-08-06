import React from 'react';
import { motion } from "framer-motion";

const Feature = ({ data, updateData, label}) => {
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
        {/* Fonts */}
        <div>
          <label className="block text-sm text-gray-600">Fonts</label>
          <input
            type="text"
            value={data.fonts}
            name="fonts"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter fonts"
            onChange={handleChange}

          />
        </div>

        {/* Supported Languages (Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Supported Languages</label>
          <input
            type="text"
            value={data.supported_language}
            name="supported_language"

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter supported languages"
            onChange={handleChange}

          />
        </div>

        {/* Supported Files (Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Supported Files</label>
          <input
            type="text"
            value={data.supported_file}
            name="supported_file"

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter supported files"
            onChange={handleChange}

          />
        </div>

        {/* Built-in Other Features (Text Area) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Built-in Other Features</label>
          <textarea
                      name="built_in_feature"

            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter built-in features"
            value={data.built_in_feature}
            onChange={handleChange}

            rows="3"
          ></textarea>
        </div>

        {/* Special Feature (Text Area) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Special Feature</label>
          <textarea
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter special feature"
            value={data.special_feature}
            name="special_feature"
            onChange={handleChange}

            rows="3"
          ></textarea>
        </div>

        {/* Humidity Temperature */}
        <div>
          <label className="block text-sm text-gray-600">Humidity Temperature</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter humidity temperature"
            value={data.humidity_tolerance}
            name="humidity_tolerance"
            onChange={handleChange}

          />
        </div>

        {/* Operating Temperature */}
        <div>
          <label className="block text-sm text-gray-600">Operating Temperature</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter operating temperature"
            value={data.operating_temperature}
            name="operating_temperature"
            onChange={handleChange}

          />
        </div>

        {/* Sequential Numbering */}
        <div>
          <label className="block text-sm text-gray-600">Sequential Numbering</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter sequential numbering"
            value={data.sequential_numbering}
            name="sequential_numbering"
            onChange={handleChange}

          />
        </div>

        {/* Lifetime Free Software */}
        <div>
          <label className="block text-sm text-gray-600">Lifetime Free Software</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter software details"
            value={data.life_time_free_software}
            name="life_time_free_software"
            onChange={handleChange}

          />
        </div>

        {/* Field Rotation */}
        <div>
          <label className="block text-sm text-gray-600">Field Rotation</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter field rotation"
            value={data.field_rotation}
            name="field_rotation"
            onChange={handleChange}

          />
        </div>

        {/* Production */}
        <div>
          <label className="block text-sm text-gray-600">Production</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter production details"
            value={data.production}
            name="production"
            onChange={handleChange}

          />
        </div>

        {/* Setup Time */}
        <div>
          <label className="block text-sm text-gray-600">Setup Time</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter setup time"
            value={data.setup_time}
            name="setup_time"
            onChange={handleChange}

          />
        </div>
      </motion.div>
  );
};

export default Feature;
