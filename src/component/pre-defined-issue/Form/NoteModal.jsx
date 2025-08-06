 

 import { Controls } from '@xyflow/react';
import React, { useState } from 'react';
import { useLocation } from 'react-router';
import Swal from 'sweetalert2';

const NoteModal = ({ isOpen, setIsOpen, stepList, setStepList }) => {
  const [inputType, setInputType] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const location = useLocation();
  const flowchartId = location.pathname.split('/')[2];

  const [formData, setFormData] = useState({
    flowchart_id: flowchartId,
    step_type: '',
    media: '',
    description: ''
  });

 

  // 🔧 Handle normal text/select changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setFormData(prev => ({ ...prev, media: file }));
    }
  };
  const handleVideoChange=(e)=>{
    const video=e.target.files[0];;
     setFormData(prev => ({ ...prev, media: video }));
    console.log("vidoe file-->",video);
  }

  // 🔧 Submit form data and close modal
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   setStepList(prev => [...prev, formData]);
  //   setIsOpen(false);
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
   setStepList(prev => [...prev, formData]);
    const latestFormData = new FormData();
    latestFormData.append("description", formData.description);
    latestFormData.append("flowchart_id", formData.flowchart_id);
    latestFormData.append("step_type", formData.step_type);
  
    if (formData.media && formData.media instanceof File) {
      latestFormData.append("media", formData.media);
    }
  
    try {
      const response = await createFlow(latestFormData);
      if (response.status === 201) {
        setIsOpen(false); // ✅ Success ke baad modal close
        Swal.fire({
          title: `Success`,
          text: "Step uploaded Successfully",
          icon: "success",
          draggable: true,
        });
      }
    } catch (error) {
      console.log("error",error)
      Swal.fire({
        text: `Failed to upload step`,
        icon: "error",
        draggable: true,
      });
    }
  };

  console.log("this is steplist in note Modal", stepList);

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md z-50">
            <h2 className="text-xl font-semibold mb-4">Create Step (Note)</h2>
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Step Type */}
              <div>
                <label className="block text-sm font-medium">Step Type</label>
                <select
                  name="step_type"
                  value={formData.step_type}
                  onChange={handleChange}
                  className="block w-full rounded border px-2 py-1"
                >
                  <option value="">Select Step type</option>
                  <option value="Start">Start</option>
                  <option value="Action">Action</option>
                  <option value="Note">Note</option>
                  <option value="End">End</option>
                </select>
              </div>

              {/* Input Type */}
              <div>
                <label className="block text-sm font-medium">Input Type</label>
                <select
                  value={inputType}
                  onChange={(e) => setInputType(e.target.value)}
                  className="block w-full rounded border px-2 py-1"
                >
                  <option value="">Select Input type</option>
                  <option value="Video">Video</option>
                  <option value="Image">Image</option>
                  <option value="Text">Text</option>
                </select>
              </div>

              {/* Image Upload */}
              {inputType === 'Image' && (
                <div>
                  <label className="block text-sm font-medium">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full border rounded px-2 py-1"
                  />
                </div>
              )}

              {/* Video Select */}
              {inputType === 'Video' && (
                <div>
                    <input
                    type="file"
                  accept="video/*"
                   onChange={handleVideoChange}
                    className="block w-full border rounded px-2 py-1"
                  />
                  
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-sm font-medium">Description</label>
                <input
                  name="description"
                  type="text"
                  onChange={handleChange}
                  required
                  className="w-full border rounded px-2 py-1"
                  placeholder="Enter description"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default NoteModal;
