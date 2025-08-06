 
import { useState } from "react";

const IssueStepForm = ({ index, currentStep, updateStep, removeStep, addStep }) => {
  const [stepData, setStepData] = useState(currentStep);
  const [uploadedFile, setUploadedFile] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedStep = { ...stepData, [name]: value };
    setStepData(updatedStep);
    updateStep(index, updatedStep);
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setUploadedFile(file);
    setStepData((prev) => ({ ...prev, issue_step_video: file }));
    updateStep(index, { ...stepData, issue_step_video: file });
  };

  return (
    <div className="mt-4 mb-6 ">
      {/* Grid Layout: Left = Step Name & Image | Right = Step Description */}
      {/* <div className="grid grid-cols-2 gap-6 items-start">
         <div className="flex flex-col h-full">
          <div>
            <label className="text-md mb-2 block text-gray-700 font-medium">Step Name</label>
            <input
              type="text"
              name="issue_step_name"
              value={stepData.issue_step_name}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
              placeholder="Enter step name"
            />
          </div>

          <div>
            <label className="text-md mb-2 block text-gray-700 font-medium">Step Image</label>
            <label className="flex w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 py-6 hover:bg-gray-50">
              <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500">JPG, PNG (max. 50MB)</p>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
            </label>
            {uploadedFile && (
              <p className="mt-2 text-sm text-green-500">Uploaded: {uploadedFile.name}</p>
            )}
          </div>
        <div className="flex flex-col h-full justify-between">
          <div>
            <label className="text-md mb-2 block text-gray-700 font-medium">Step Description</label>
            <textarea
              name="issue_step_description"
              value={stepData.issue_step_description}
              onChange={handleChange}
              rows="5"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 shadow-sm placeholder:text-gray-400 focus:border-gray-400 focus:outline-none"
              placeholder="Enter step description"
            />
          </div>

        </div>
      </div> 

      </div> */}
      <div className="flex gap-6 mb-4">
        {/* Left Column - Issue Title & Issue Image (Matching height with description) */}
        <div className="w-1/2 flex flex-col">
          {/* Issue Title */}
          <div className="pb-2">
          <label className="text-md mb-2 block text-gray-700 font-medium">Step Name</label>
          <input
              type="text"
              name="issue_step_name"
              value={stepData.issue_step_name}
              className="w-full rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
              placeholder="Enter Step Name"
              onChange={handleChange}
            />
          </div>

          {/* Issue Image - Same height as Issue Description */}
          <div className="flex-grow mb-4">
          <label className="text-md mb-2 block text-gray-700 font-medium">Step Video</label>
          <div
              className="relative flex h-full min-h-[250px] w-full cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-400 bg-gray-50 p-4 text-center hover:border-slate-300"
              // onDrop={handleDrop}
              // onDragOver={(e) => e.preventDefault()}
            >
               <p className="mb-2 text-sm text-gray-500">
                <span className="font-semibold">Click to upload</span>
              </p>
              <p className="text-xs text-gray-500">MP4 </p>
              <input
                type="file"
                className="absolute h-full w-full opacity-0 cursor-pointer"
                onChange={handleFileUpload}
              />
            </div>
            {uploadedFile && (
              <p className="mt-2 text-sm text-green-500">Uploaded: {uploadedFile.name}</p>
            )}
          </div>
        </div>

        {/* Right Column - Issue Description (Same height as image) */}
        <div className="w-1/2 flex flex-col mb-4">
        <label className="text-md mb-2 block text-gray-700 font-medium">Step Description</label>
        <textarea
            name="issue_step_description"
            value={stepData.issue_step_description}
            className="h-full min-h-full w-full flex-grow rounded-md border border-slate-400 bg-transparent px-3 py-2 text-sm text-slate-700 shadow-sm transition duration-300 ease-in-out placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:shadow focus:outline-none"
            placeholder="Enter Step Description"
            onChange={handleChange}
          />
        </div>
      </div>
      {/* Buttons: Add & Remove Step */}
      <div className="mt-6 flex justify-end gap-2">
        
           {index === 0 ? 
            <></>
         : 
         <button
         onClick={() => removeStep(index)}
         className="flex w-full items-center gap-1 rounded-md bg-red-200 px-4 py-2 text-sm text-red-500 transition-all hover:shadow-xl sm:w-auto"
         >
        Remove Step
      </button> 
          
          }
        <button
          onClick={addStep}
          className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
          >
          Add Step
        </button>
      </div>
    </div>
  );
};

export default IssueStepForm;





