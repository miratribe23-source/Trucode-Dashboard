import React, { useEffect, useState } from "react";
import { fielUrl } from "../../../config/url";
import { getCurrentIssueAPI } from "../../../api_services/issueService";

const IssueEditStepForm = ({ step  }) => {
  const [issueInfo,setIssueInfo]=useState();
  console.log("stepssss",step)
  const issue_id=step[0]?.issue_id
  console.log("issue_ID",issue_id)
  // console.log("this is step data00001 -->",step)
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   updateStep(index, { ...step, [name]: value });
  // };

  // const handleFileUpload = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     updateStep(index, { ...step, issue_step_video: file });
  //   }
  // };
const  fetchCurrentIssueInfo=async()=>{
  try {
    const response=await getCurrentIssueAPI(issue_id);
    console.log("Hello Resp images-->",response.data.issue_images)
    setIssueInfo(response.data);

    
  } catch (error) {
    console.log(error)
    
  }
}
useEffect(()=>{
  fetchCurrentIssueInfo();
},[step.issue_id]);



  // <div className="flex flex-col">
  //   {issueInfo?.length > 0 && issueInfo.map((issue, index) => (
  //     <div key={index} className="mt-4 border p-4 rounded-lg shadow-md">
  //       <div className="flex justify-between items-center">
  //         <h3 className="text-lg font-medium">Issue {index + 1}</h3>
  //       </div>

  //       <div className="mt-2">
  //         <label className="block text-sm font-medium text-gray-700">Step Name</label>
  //         <input
  //           type="text"
  //           name="issue_step_name"
  //           value={issue.issue_step_name}
  //           onChange={handleChange}
  //           className="mt-1 block w-full border rounded px-3 py-2"
  //           placeholder="Enter step name"
  //           disabled
  //         />
  //       </div>

  //       <div className="mt-2">
  //         <label className="block text-sm font-medium text-gray-700">Step Description</label>
  //         <textarea
  //           name="issue_step_description"
  //           value={issue.issue_step_description}
  //           onChange={handleChange}
  //           className="mt-1 block w-full border rounded px-3 py-2"
  //           placeholder="Enter step description"
  //           disabled
  //         />
  //       </div>

  //       {/* Display steps for this specific issue */}
  //       {issue?.steps && issue.steps.map((step, stepIndex) => (
  //         <div key={stepIndex} className="mt-4 border p-4 rounded-lg shadow-md">
  //           <div className="flex justify-between items-center">
  //             <h3 className="text-lg font-medium">Step {stepIndex + 1}</h3>
  //           </div>
  //           <p className="mt-2 text-sm text-gray-600">{step.step_description}</p>

  //           {/* Optional: Display video if step has video URL */}
  //           {step.step_video_url && (
  //             <video
  //               controls
  //               className="mt-2 w-full rounded"
  //               src={step.step_video_url}
  //             >
  //               Your browser does not support the video tag.
  //             </video>
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   ))}
  // </div>
  return (
    <>
  <div className="mt-4 p-4 rounded-lg shadow-md overflow-x-auto">
  <h3 className="text-lg font-medium mb-2">Issue Images</h3>
  <div className="flex flex-row flex-wrap gap-24">
    {issueInfo && issueInfo.issue_images && issueInfo.issue_images.length > 0 ? (
      issueInfo.issue_images.map((image) => (
        <img 
          key={image.image_path}
          src={`${fielUrl}${image.image_path}`} 
          alt="" 
          className="w-[250px] h-[250px] border rounded-md object-cover mb-2"
        />
      ))
    ) : (
      <h1>No Image Available</h1>
    )}
  </div>
</div>



    {/* this is here we show the images of issues  */}
      {issueInfo && (
        <div className="mt-4 border p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-medium">Issue Steps</h3>

          {/* Render steps from the issue */}
          {issueInfo.steps?.map((stepData, stepIndex) => (
            <div key={stepIndex} className="mt-4 border p-4 rounded-lg shadow-md">
              <h3 className="text-lg font-medium">Step {stepIndex + 1}</h3>
              <p className="mt-2 text-sm text-gray-600"> <span className="text-base font-semibold">Step Name:</span> {stepData.issue_step_name}</p>

              <p className="mt-2 text-sm text-gray-600"> <span className="text-base font-semibold">Step Description: </span> {stepData.issue_step_description}</p>
              <p className="mt-2   text-gray-600 text-base font-semibold ">  Step Video: </p>
  
              {stepData.issue_step_video && (
                <div  className="flex  items-center mb-3"> 
  <video
    controls
     className="mt-0 w-[250px] h-[250px] rounded "

    src={`${fielUrl}${stepData.issue_step_video}`}
  >
    Your browser does not support the video tag.
  </video>
  </div>
)}

            </div>
          ))}
        </div>
      )}
    </>
  );
  
}
  
 
   
    // {
    //   issueInfo?.length>0 && issueInfo.map((issue, index) => (
    //     <div key={index} className="mt-4 border p-4 rounded-lg shadow-md">
    //       <div className="flex justify-between items-center">
    //         <h3 className="text-lg font-medium">Step {index}</h3>
    //       </div>
    //       <div className="mt-2">
    //     <label className="block text-sm font-medium text-gray-700">Step Name</label>
    //     <input
    //       type="text"
    //       name="issue_step_name"
    //       value={step.issue_step_name}
    //       onChange={handleChange}
    //       className="mt-1 block w-full border rounded px-3 py-2"
    //       placeholder="Enter step name"
    //       disabled

    //     />
    //   </div>
    //   <div className="mt-2">
    //     <label className="block text-sm font-medium text-gray-700">Step Description</label>
    //     <textarea
    //       name="issue_step_description"
    //       value={step.issue_step_description}
    //       onChange={handleChange}
    //       className="mt-1 block w-full border rounded px-3 py-2"
    //       placeholder="Enter step description"
    //       disabled

    //     />
    //   </div>

    //     </div>
    //   ))
    // }
    

    // <div className="mt-4 border p-4 rounded-lg shadow-md">
      // {/* <div className="flex justify-between items-center">
      //   <h3 className="text-lg font-medium">Step {index + 1}</h3>
      //   <button
      //     className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700"
      //     onClick={() => removeStep(index)}
      //   >
      //     Remove
      //   </button>
      // </div> */}
      
      // {/* <div className="mt-2">
      //   <label className="block text-sm font-medium text-gray-700">Step Name</label>
      //   <input
      //     type="text"
      //     name="issue_step_name"
      //     value={step.issue_step_name}
      //     onChange={handleChange}
      //     className="mt-1 block w-full border rounded px-3 py-2"
      //     placeholder="Enter step name"
      //     disabled

      //   />
      // </div> */}

      // {/* <div className="mt-2">
      //   <label className="block text-sm font-medium text-gray-700">Step Description</label>
      //   <textarea
      //     name="issue_step_description"
      //     value={step.issue_step_description}
      //     onChange={handleChange}
      //     className="mt-1 block w-full border rounded px-3 py-2"
      //     placeholder="Enter step description"
      //     disabled

      //   />
      // </div> */}

      // <div className="mt-2">
      //   <label className="block text-sm font-medium text-gray-700">Step Video</label>
      //   {typeof step.issue_step_video === "string" ? (
      //     <div className="flex gap-2 items-center">
      //       <a
      //         href={ `${fielUrl} step.issue_step_video` }
      //         target="_blank"
      //         rel="noopener noreferrer"
      //         className="text-primary underline"
      //       >
      //         View Current Video
      //       </a>
      //       {/* <span className="text-gray-500">or Upload New</span> */}
      //     </div>
      //   ) : null}
      //   <input
      //     type="file"
      //     accept="video/*"
      //     onChange={handleFileUpload}
      //     className="mt-1 block w-full border rounded px-3 py-2"
      //     disabled

      //   />
      // </div>
    // </div>
  // )
// };

export default IssueEditStepForm;
