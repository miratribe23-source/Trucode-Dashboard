import React, { useEffect, useRef, useState } from "react";
import { IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import axios from "axios";
import { addTechnicianAPI } from "../../api_services/technicianService";
import Swal from "sweetalert2";
import { createVideoAPI } from "../../api_services/videoServices";


const VideoAdd = ({ isOpen, setIsOpen }) => {
    const [image, setImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const fileInputRef = useRef(null);
    const [uploadedFile, setUploadedFile] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
    });

    const [errors, setErrors] = useState({});
    
    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        setUploadedFile(file);
      };


    const handleDrop = (event) => {
        event.preventDefault();
        event.stopPropagation();
        console.log("img img")
          console.log("files:", event.dataTransfer.files);
  console.log("items:", event.dataTransfer.items);
  console.log("selected file:", file);
  console.log("selected item kind:", item?.kind);
        const file = event.dataTransfer.files[0];
        console.log("singleFile",file)
        setImageFile(file);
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
    const validateForm = () => {
        let newErrors = {};
        
        if (!formData.title.trim()) newErrors.title = "Name is required.";
        if (!formData.description.trim()) newErrors.description = "Description is required.";
        if (!uploadedFile) newErrors.uploadedFile = "Video is required.";
        if (!image) newErrors.image = "Image is required.";
      
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        console.log("Submitting video here bro",imageFile)
        e.preventDefault();
        if (validateForm()) {
                    console.log("Submitting video here bro1")

            const data = {
                video_name: formData.title,
                video_description: formData.description,
                video_thumbnail: imageFile,
                video_file: uploadedFile,
                status: 'active',
            };
            console.log("Formatted Data successfully--->", data);
            const response = await createVideoAPI(data);
            console.log("final response", response);

            if (response.status == 201) {
                Swal.fire({
                    title: `Success`,
                    text: "Video Created Successfully",
                    icon: "success",
                    draggable: true,
                });
            } else {
                Swal.fire({
                    text: `${response.response.data.errors.mobile_number[0]}`,
                    icon: "error",
                    draggable: true,
                });
            }
            setIsOpen(false);
            setFormData({
                title: "",
                description: "",
            });
            setUploadedFile(null);
            setImageFile(null);
            setImage(null);
        }
    };

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
                    >
                        <button
                            onClick={() => {
                                setIsOpen(false);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Create Video</h2>

                        {/* Added onSubmit to form */}
                        <form
                            className="relative space-y-4"
                            onSubmit={handleSubmit}
                        >
                            {/* Full Name */}

                            <div>
                                <label className="block text-sm text-gray-600">Video Title</label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter video title"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                                {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}
                            </div>

                            {/* description */}
                            <div>
                                <label className="block text-sm text-gray-600">Description</label>
                                <input
                                    type="text"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter video description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                                {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
                            </div>

                           
                            {/* <div className="mb-4 flex-grow">
                                <label className="block text-sm text-gray-600">Upload Thumbnail</label>
                                <div
                                className="flex w-full max-w-md cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-6 transition hover:border-primary"
                                onDragOver={(e) => e.preventDefault()} // Necessary for drag-and-drop to work
                                onDragEnter={(e) => e.preventDefault()} // Prevents default behavior
                                onDrop={(event)=>{
                                     console.log("DROP triggered"); // 🔥 does this show?
                                    handleDrop(event)}} // Handles file drop
                                onClick={() => fileInputRef.current.click()} // Opens file input on click
                            >
                                {image ? (
                                    <img
                                        src={image}
                                        alt="Uploaded Preview"
                                        className="h-60 w-full rounded-md object-cover"
                                    />
                                ) : (
                                    <p className="text-center text-gray-500">Click or drag & drop an image to upload</p>
                                )}
                            </div>
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                ref={fileInputRef}
                                // onChange={handleFileChange}
                            />
                            {errors.image && <p className="text-xs text-red-500">{errors.image}</p>}

                                {/* {uploadedFile && <p className="mt-2 text-sm text-green-500">Uploaded: {uploadedFile.name}</p>} */}
                            {/* </div> */} 
                            <div className="mb-4 flex-grow">
  <label className="block text-sm text-gray-600">Upload Thumbnail</label>

  <div
    className="flex w-full max-w-md cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-6 transition hover:border-primary"
    onDragOver={(e) => e.preventDefault()}
    onDragEnter={(e) => e.preventDefault()}
    onDrop={(event) => {
      event.preventDefault();
      event.stopPropagation();
      const file = event.dataTransfer.files[0];
      console.log("DROP triggered, file:", file);
      if (file) {
        setImageFile(file);
        previewImage(file); // this should use URL.createObjectURL internally
      }
    }}
    onClick={() => fileInputRef.current.click()}
  >
    {image ? (
      <img
        src={image}
        alt="Uploaded Preview"
        className="h-60 w-full rounded-md object-cover"
      />
    ) : (
      <p className="text-center text-gray-500">
        Click or drag & drop an image to upload
      </p>
    )}
  </div>

  <input
    type="file"
    accept="image/*"
    className="hidden"
    ref={fileInputRef}
    onChange={(e) => {
      const file = e.target.files[0];
      console.log("onChange triggered, file:", file);
      if (file) {
        setImageFile(file);
        previewImage(file);
      }
    }}
  />

  {errors.image && (
    <p className="text-xs text-red-500">{errors.image}</p>
  )}
</div>

                            <div className="mb-4 flex-grow">
                                <label className="block text-sm text-gray-600">Upload Video</label>
                                <div
                                    className="relative flex h-full min-h-[100px] w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-400 bg-gray-50 p-4 text-center hover:border-slate-300"
                                    // onDrop={handleDrop}
                                    // onDragOver={(e) => e.preventDefault()}
                                >
                                    <p className="mb-2 text-sm text-gray-500">
                                        <span className="font-semibold">Click to upload</span>
                                    </p>
                                    <p className="text-xs text-gray-500">MP4 </p>
                                    <input
                                        type="file"
                                        className="absolute h-full w-full cursor-pointer opacity-0"
                                        onChange={handleFileUpload}
                                    />
                                </div>
                                {uploadedFile && <p className="mt-2 text-sm text-green-500">Uploaded: {uploadedFile.name}</p>}
                                {errors.uploadedFile && <p className="text-xs text-red-500">{errors.uploadedFile}</p>}

                            </div>

                            {/* Hidden File Input */}
                           

                            {/* Buttons */}
                            <div className="mt-4 flex justify-center gap-4">
                                <button
                                    type="submit"
                                    className="rounded-md bg-primary px-4 py-2 text-white"
                                >
                                    Add
                                </button>
                                <button
                                    type="button"
                                    className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default VideoAdd;
