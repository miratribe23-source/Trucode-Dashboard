import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { fielUrl } from "../../../config/url";

const ProductImage = ({ data, updateData }) => {
  const [image, setImage] = useState(null);
  const [tempImage, setTempImage] = useState(null);
  const [fileImage, setFileImage] = useState(null);
  const fileInputRef = useRef(null);

  // Update image when data.product_image changes (from parent)
  useEffect(() => {
    console.log("Type of product_image:", typeof data?.product_image);
  
    if(data?.product_image){
      if (typeof data?.product_image === "string") {
        setImage(`${fielUrl}${data.product_image}`);
      } else{
        console.log("Object", data?.product_image)
        setImage(URL.createObjectURL(data.product_image)); // Temporary preview
      }
    }
  }, [data?.product_image]);
  

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    handleNewImage(event.dataTransfer.files[0]);
  };

  const handleFileChange = (event) => {
    handleNewImage(event.target.files[0]);
  };

  const handleNewImage = (file) => {
    if (file && file.type.startsWith("image/")) {
      setFileImage(file);
      setTempImage(URL.createObjectURL(file)); // Temporary preview
    }
  };

  const handleSave = () => {
    if (fileImage) {
      updateData({ "product_image": fileImage }); // Parent will handle state update
      setImage(tempImage); // Update UI immediately
      console.log("Temp Image", tempImage);
      setTempImage(null); // Clear temporary preview
      setFileImage(null); // Clear file reference
    }
  };

  const handleDiscard = () => {
    setTempImage(null);
    setFileImage(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5 }}
      className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <div
        className="w-full max-w-md border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition hover:border-primary"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
      >
        {tempImage ? (
          <img src={tempImage} alt="Preview" className="w-full h-60 object-cover rounded-md" />
        ) : image ? (
          <img src={image} alt="Uploaded Preview" className="w-full h-60 object-cover rounded-md" />
        ) : (
          <p className="text-gray-500 text-center">Click or drag & drop an image to upload</p>
        )}
      </div>

      <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />

      {data?.product_image && !tempImage && (
        <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-700" onClick={() => fileInputRef.current.click()}>
          Change Image
        </button>
      )}

      {tempImage && (
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700" onClick={handleSave}>
            Save
          </button>
          <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700" onClick={handleDiscard}>
            Discard
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ProductImage;
