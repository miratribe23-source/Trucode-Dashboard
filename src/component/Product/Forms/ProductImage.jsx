import React, { useState, useRef } from "react";
import { motion } from "framer-motion";

const ProductImage = ({ data, updateData, label}) => {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files[0];
    previewImage(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    updateData({ "product_image": file });

    previewImage(file);
  };

  const previewImage = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div// Remount component on step change
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.5 }} className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">

      {/* Drop Zone */}
      <div
        className="w-full max-w-md border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition hover:border-primary"
        onDragOver={(e) => e.preventDefault()} // Necessary for drag-and-drop to work
        onDragEnter={(e) => e.preventDefault()} // Prevents default behavior
        onDrop={handleDrop} // Handles file drop
        onClick={() => fileInputRef.current.click()} // Opens file input on click
      >
        {image ? (
          <img src={image} alt="Uploaded Preview" className="w-full h-60 object-cover rounded-md" />
        ) : (
          <p className="text-gray-500 text-center">Click or drag & drop an image to upload</p>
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
