 import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import Swal from 'sweetalert2';
import { createFlow } from '../../api_services/issueService';

const AddStepModal = ({ isOpen, setIsOpen, stepList, setStepList }) => {
  const [inputType, setInputType] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const location = useLocation();
  const flowchartId = location.pathname.split('/')[3];
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    flowchart_id: flowchartId,
    step_type: '',
    media: '',
    description: '',
    input_type: '',
    upload_image:'0',
  });

  // Reset form each time modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        flowchart_id: flowchartId,
        step_type: '',
        media: '',
        description: '',
        input_type: '',
        upload_image:'0'
      });
      setInputType('');
      setSelectedImage(null);
    }
  }, [isOpen, flowchartId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputTypeChange = (e) => {
    const value = e.target.value;
    setInputType(value);
    setFormData((prev) => ({ ...prev, input_type: value }));
  };

  const handleVideoChange = (e) => {
    const video = e.target.files[0];
    if (video) {
      setFormData((prev) => ({ ...prev, media: video }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setFormData((prev) => ({ ...prev, media: file }));
    }
  };
console.log("--------------",formData)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStepList((prev) => [...prev, formData]);

    const latestFormData = new FormData();
    latestFormData.append('description', formData.description);
    latestFormData.append('flowchart_id', formData.flowchart_id);
    latestFormData.append('step_type', formData.step_type);
    latestFormData.append('input_type', formData.input_type);
    latestFormData.append('upload_image', formData.upload_image);


    if (formData.media && formData.media instanceof File) {
      latestFormData.append('media', formData.media);
    }

    // ✅ Log FormData content
    console.log('FormData contents:');
    for (let pair of latestFormData.entries()) {
      console.log(`${pair[0]}:`, pair[1]);
    }

    try {
      const response = await createFlow(latestFormData);
      console.log("77777777777777777777",response.data);

      if (response.status === 201) {
        setIsOpen(false);
        Swal.fire({
          title: 'Success',
          text: 'Step uploaded Successfully',
          icon: 'success',
          draggable: true,
        });
      }
    } catch (error) {
      console.error('Upload error:', error);
      Swal.fire({
        text: 'Failed to upload step',
        icon: 'error',
        draggable: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      {isOpen && (
        <>
          {/* Overlay */}
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40" />

          {/* Modal Content */}
          <div className="fixed bg-white p-6 rounded-lg shadow-lg w-full max-w-md z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h2 className="text-xl font-semibold mb-4">Create Step</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Step Type</label>
                <select
                  name="step_type"
                  value={formData.step_type}
                  onChange={handleChange}
                  className="block w-full rounded border px-2 py-1"
                >
                  <option value="">Select Step type</option>
                  <option value="Start">Start</option>
                  <option value="Question">Question</option>
                  <option value="Action">Action</option>
                  <option value="Note">Note</option>
                  <option value="End">End</option>
                </select>
              </div>

              {/* Input Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Input Type</label>
                <select
                  value={inputType}
                  onChange={handleInputTypeChange}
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
                  <label className="block text-sm font-medium text-gray-700">Upload Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full border rounded px-2 py-1"
                  />
                </div>
              )}

              {/* Video Upload */}
              {inputType === 'Video' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Upload Video</label>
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
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <input
                  name="description"
                  type="text"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full border rounded px-2 py-1"
                  placeholder="Enter description"
                  required
                />
              </div>
              {/* this is for allow upload image or not  */}
                 <div>
                <label className="block text-sm font-medium text-gray-700">Allow to Upload Image??</label>
                <select
                name='upload_image'
                  value={formData.upload_image}
                  onChange={handleChange}
                  className="block w-full rounded border px-2 py-1"
                >
                  <option value="0">No</option>
                  <option value="1">Yes</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className={`px-4 py-2 text-white rounded transition ${
                    submitting
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {submitting ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
};

export default AddStepModal;
