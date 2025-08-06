import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import EditMainIssue from "./editForm/EditMainIssue";
import IssueEditStepForm from "./editForm/IssueEditStepForm";
import { addIssueAPI, editIssueAPI, getCurrentIssueAPI } from "../../api_services/issueService";

const PredefinedissueView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const issue_id = location?.pathname?.split('/')[2];

  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);

  const stepObj = {
    issue_step_name: "",
    issue_step_description: "",
    issue_step_video: "",
  };

  const [issueDescription, setIssueDescription] = useState({
    issue_title: "",
    issue_description: "",
    issue_image: null,
  });

  const [steps, setSteps] = useState([stepObj]);

  const printerDropdownRef = useRef(null);
  const productDropdownRef = useRef(null);
  const [dropDownOpenPrinter, setDropDownOpenPrinter] = useState(false);
  const [dropDownOpenProduct, setDropDownOpenProduct] = useState(false);

  const addStep = (e) => {
    e.preventDefault();
    setSteps([...steps, { ...stepObj }]);
  };

  const updateStep = (index, updatedStep) => {
    const newSteps = steps.map((step, i) => (i === index ? updatedStep : step));
    setSteps(newSteps);
  };

  const removeStep = (index) => {
    setSteps((prevSteps) => prevSteps.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!issueDescription.issue_title.trim() || 
        !issueDescription.issue_description.trim() || 
        !issueDescription.issue_image) {
      Swal.fire({
        title: "Error",
        text: "All fields in Issue Description are required",
        icon: "error",
      });
      return;
    }

    const isFirstStepValid = steps.length > 0 && 
      steps[0].issue_step_name.trim() && 
      steps[0].issue_step_description.trim() && 
      steps[0].issue_step_video;

    if (!isFirstStepValid) {
      Swal.fire({
        title: "Error",
        text: "At least the first step must be completely filled",
        icon: "error",
      });
      return;
    }

    const areAllStepsValid = steps.every(step =>
      step.issue_step_name.trim() && 
      step.issue_step_description.trim() && 
      step.issue_step_video
    );

    if (!areAllStepsValid) {
      Swal.fire({
        title: "Error",
        text: "All fields in each step must be filled",
        icon: "error",
      });
      return;
    }

    const new_steps = steps.map((step, index) => ({
      issue_step_number: index + 1,
      issue_step_name: step.issue_step_name,
      issue_step_description: step.issue_step_description,
      issue_step_video: step.issue_step_video,
    }));

    const data = {
      issue_title: issueDescription.issue_title,
      issue_description: issueDescription.issue_description,
      // issue_image: issueDescription.issue_image,
      // steps: new_steps,
    };

    try {
      let id = issue_id;
      const response = await editIssueAPI(data, id);
      if (response.status === 200) {
        Swal.fire({
          title: "Success",
          text: "Issue Created Successfully",
          icon: "success",
        });
        navigate("/issue");
      } else {
        Swal.fire({
          title: "Error",
          text: "Oops! Something Went Wrong",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Something went wrong. Please try again.",
        icon: "error",
      });
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getCurrentIssueAPI(issue_id);
      if (response.status === 200) {
        const { issue_title, issue_description, issue_image, steps } = response.data;
        setIssueDescription({ issue_title, issue_description, issue_image });
        setSteps(steps || []);
      }
    } catch (error) {
      console.error("Error fetching issue:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (issue_id) fetchData();
  }, [issue_id]);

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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mx-auto w-full">
      <div className="flex w-full flex-wrap items-center justify-between">
        <div className="flex flex-col items-start gap-1 text-gray-800">
          <p className="text-lg font-medium sm:text-2xl">View Issue</p>
          <p className="text-xs font-medium text-gray-500 sm:text-lg">
            View issue details to guide through it.
          </p>
        </div>
      </div>

      <div className="my-4">
        {loading ? (
          <div className="flex h-40 items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-t-transparent"></div>
          </div>
        ) : (
          <>
            <EditMainIssue issueDescription={issueDescription} setIssueDescription={setIssueDescription} />
            <IssueEditStepForm step={steps}/>
            {/* {steps.map((step, index) => (
              <IssueEditStepForm
                key={index}
                step={step}
                index={index}
                updateStep={updateStep}
                removeStep={removeStep}
              />
            ))} */}
            {/* <button
              onClick={addStep}
              className="mt-4 rounded bg-primary px-4 py-2 text-white hover:bg-blue-700"
            >
              Add Step
            </button> */}
          </>
        )}
      </div>

      {/* <div className="flex justify-end gap-4 mt-6">
        <button className="rounded bg-gray-300 px-4 py-2 hover:bg-gray-400">
          Discard
        </button>
        <button
          onClick={handleSubmit}
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-700"
        >
          Save Issue
        </button>
      </div> */}
    </div>
  );
};

export default PredefinedissueView;
