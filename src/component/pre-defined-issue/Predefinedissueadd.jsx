import React, { useState, useEffect, useRef } from "react";
import MainIssue from "./Form/MainIssue";
import IssueStepForm from "./Form/IssueStepForm";
import Swal from "sweetalert2";
import { addIssueAPI } from "../../api_services/issueService";
import { useNavigate } from "react-router-dom";

const Predefinedissueadd = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const stepObj = {
    issue_step_name: "",
    issue_step_description: "",
    issue_step_video: "",
  }
  const [issueDescription, setIssueDescription] = useState({
    issue_title:"",
    issue_description:"",
    issue_image: null
  });

  const [steps, setSteps] = useState([stepObj]);
  const [loading, setLoading] = useState(false);


  const printerDropdownRef = useRef(null);
  const productDropdownRef = useRef(null);

 

  // Handle clicks outside the dropdown to close it
  



 
  const addStep = (e) => {
    e.preventDefault();
    setSteps([...steps, { ...stepObj }]); // Create a new step object
  };

  // Update a step at a given index
  const updateStep = (index, updatedStep) => {
    const newSteps = steps.map((step, i) => (i === index ? updatedStep : step));
    setSteps(newSteps);
  };

  // Remove a step by index
  const removeStep = (index) => {
    setSteps((prevSteps) => {
      console.log("Before Removing:", prevSteps);
      const updatedSteps = prevSteps.filter((_, i) => i !== index);
      console.log("After Removing:", updatedSteps);
      return updatedSteps;
    });
  };
  


  const handleSubmit = async() => {
    // Validate issueDescription fields
    console.log("Steps", steps);
    setIsLoading(true);
    if (!issueDescription.issue_title.trim() || 
        !issueDescription.issue_description.trim() || 
        !issueDescription.issue_image) {
          Swal.fire({
            title: `Error`,
            text: "All fields in Issue Description are required",
            icon: "error",
            draggable: true,
        });
      return;
    }
  
    // Validate at least the first step is fully filled
    const isFirstStepValid = steps.length > 0 && 
      steps[0].issue_step_name.trim() && 
      steps[0].issue_step_description.trim() && 
      steps[0].issue_step_video;
  
    if (!isFirstStepValid) {
      Swal.fire({
        title: `Error`,
        text: "At least the first step must be completely filled",
        icon: "error",
        draggable: true,
    });
      return;
    }
  
    // Validate all steps have required fields filled
    const areAllStepsValid = steps.every(step =>
      step.issue_step_name.trim() && 
      step.issue_step_description.trim() && 
      step.issue_step_video
    );
  
    if (!areAllStepsValid) {
      Swal.fire({
        title: `Error`,
        text: "All fields in each step must be filled",
        icon: "error",
        draggable: true,
    });
      return;
    }
    let new_steps = steps.map((step, index) => {
      return {
        issue_step_number : index + 1,
        issue_step_name: step.issue_step_name,
        issue_step_description: step.issue_step_description,
        issue_step_video: step.issue_step_video
      }
    })
    const data = {
      issue_title: issueDescription.issue_title,
      issue_description: issueDescription.issue_description,
      issue_image: issueDescription.issue_image,
      steps: new_steps
    }
    // console.log("Form Submitted:", new_steps, issueDescription);
    console.log("testing for issue data for image---> ",data)
    console.log("testing before sending to server here ---> ",data)
    const response = await addIssueAPI(data);
    console.log("Response:", response);
    if(response.status == 201){
      Swal.fire({
        title: `Success`,
        text: "Issue Created Successfully",
        icon: "success",
        draggable: true,
    });
    navigate("/issue");
    }else{
      Swal.fire({
        title: `Error`,
        text: "Oops! Something Went Wrong",
        icon: "error",
        draggable: true,
    });
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (printerDropdownRef.current && !printerDropdownRef.current.contains(event.target)) {
        setDropDownOpenPrinter(false);
      }
      if (productDropdownRef.current && !productDropdownRef.current.contains(event.target)) {
        setDropDownOpenProduct(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  return (
  
     <div className="mx-auto w-full mt-4 mb-6 shadow-xl">
    {/* Sticky Header */}
    <div className="sticky top-0 z-10 rounded-t-lg bg-white/10 backdrop-blur-md p-6 flex w-full flex-wrap items-center justify-between shadow-lg">
  <div className="flex flex-col items-start gap-1 text-black">
    <p className="xs:text-xl text-lg font-normal sm:text-xl">Add New Issue</p>
  </div>
  <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
    <button className="flex w-full items-center gap-1 rounded-md bg-blue-100 px-4 py-2 text-sm text-primary transition-all hover:shadow-xl sm:w-auto" onClick={()=>navigate('/issue')}>
      Back
    </button>
    {isLoading ? 
  <button
  disabled
  className="flex w-full items-center gap-1 rounded-md bg-gray-500 px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
>
  Submitting...
</button>
: <button
onClick={() => handleSubmit()}
className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
>
Submit
</button>  
  }
  </div>
</div>


    {/* Form Section with Proper Alignment */}
    <div className="pt-4 bg-white rounded-b-lg space-y-4 px-12">
      {loading ? (
        <div className="flex h-40 items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-t-transparent"></div>
        </div>
      ) : (
        <>
          <MainIssue issueDescription={issueDescription} setIssueDescription={setIssueDescription} />
        <hr className="bg-gray-300 m-2"/> 
          {/* Dynamic Issues Section */}
          {steps.map((step, index) => (
  <div key={index} className="grid grid-cols-[24px_1fr] gap-4 pt-2 px-2 items-start relative">
    {/* Step Indicator & Connecting Line */}
    <div className="relative flex flex-col items-center h-full">
      {/* Circle Indicator */}
      <div className="w-3 h-3 mt-1.5 rounded-full bg-primary  shadow-xl shadow-primary_light ring-2 ring-primary_light"></div>

      {/* Connecting Line (only if it's not the last step) */}
      {index !== steps.length - 1 && (
        <div className="w-[1px] bg-primary h-[110%] mt-1 rounded-full ring-1 ring-primary_light"></div>
      )}
    </div>

    {/* Step Content */}
    <div className="border-b border-gray-300">
      <p className="text-md fon-normal text-primary">Step {index + 1}</p>
      <IssueStepForm
        index={index}
        currentStep={step}
        addStep={addStep}
        updateStep={updateStep}
        removeStep={removeStep}
      />
    </div>
  </div>
))}



        
        </>
      )}
    </div>
  </div>
  );
};

export default Predefinedissueadd;
