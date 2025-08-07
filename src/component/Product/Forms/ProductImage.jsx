import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

const ProductImage = ({ data, updateData, errors = {} }) => {
  const [image, setImage] = useState(
    data.product_image && typeof data.product_image === "string" ? data.product_image : null
  );
  const fileInputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files[0];
    handleFile(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    handleFile(file);
  };

  const handleFile = (file) => {
    if (file) {
      updateData({ product_image: file });
      previewImage(file);
    }
  };

  const previewImage = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 gap-4 w-full sm:grid-cols-2"
    >
      {/* Drop Zone */}
      <div
        className={`w-full max-w-md border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition ${
          errors.product_image ? "border-red-500" : "border-gray-300 hover:border-primary"
        }`}
        onDragOver={(e) => e.preventDefault()}
        onDragEnter={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
      >
        {image ? (
          <img
            src={image}
            alt="Uploaded Preview"
            className="object-cover w-full h-60 rounded-md"
          />
        ) : (
          <p className="text-center text-gray-500">Click or drag & drop an image to upload</p>
        )}
        {errors.product_image && (
          <div className="mt-2 text-xs text-red-600">{errors.product_image}</div>
        )}
      </div>

      {/* Hidden File Input */}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />
    </motion.div>
  );
};

export default ProductImage;
