import React, { useState } from 'react'
import Swal from "sweetalert2";
import { addIssueAPI } from '../../api_services/issueService';


 
const CreateNewFlow = ({isOpen, setIsOpen}) => {

  const toggleModal = () => setIsOpen(!isOpen);
   const [formData, setFormData] = useState({
    flowchart_code: '',
    title: '',
    purpose: '',
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async(e) => {
    try {
        e.preventDefault();
        console.log("RESPONSE OF fORMDATA",formData);
        const response=await addIssueAPI(formData);

      if (response.status == 201) {
        setIsOpen((prev)=>!prev);
                Swal.fire({
                    title: `Success`,
                    text: "Issue created Successfully",
                    icon: "success",
                    draggable: true,
                });
            }
    } catch (error) {
       Swal.fire({
                    text: `Failed to create Issue`,
                    icon: "error",
                    draggable: true,
                });
      
    }

    // handle form submission logic
    // const data={

    // }
    // console.log("RESPONSE AFTER SUBMIT",response)
    
  };

  return (
    <div className="p-6">
      
  
      {isOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40"
            onClick={toggleModal}
          />

          {/* Modal Content */}
          <div className="fixed bg-white p-6 rounded-lg shadow-lg w-full max-w-md z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h2 className="text-xl font-semibold mb-4">Create Item</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">FlowChart Code</label>
                <input
                  name='flowchart_code'
                  type="text"
                   onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Enter Code"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  name='title'
                  type="text"
                   onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Enter Title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Purpose</label>
                <input
                  name='purpose'  
                  type="text"
                   onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded"
                  placeholder="Enter Purpose"
                  required
                />
              </div>
             
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={toggleModal}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
};
export default CreateNewFlow;