 
import React, { useEffect, useRef, useState } from 'react'
// import { createFlow, fetchAllSteps, getFlowChartName } from './services/flowchartService';
import Swal from "sweetalert2";
import { useLocation } from 'react-router';
import { BiExport } from "react-icons/bi";
import { IoMdAdd } from "react-icons/io";
import { step, Typography } from "@material-tailwind/react";
// import { Link } from 'react-router';
import QuestionModal from './questionModal';
import { fetchAllSteps, getFlowChartName, getFlowChartStepsFromServer } from '../../api_services/issueService';
import AddStepModal from './AddStepModal';
import StepTable from './StepTable';
import { Link } from 'react-router-dom';
// import StepTable from './components/StepTable';
// import ViewMedia from './components/ViewMedia';

const ViewIssue = () => {
    
      const topScrollRef = useRef(null);
    const bottomScrollRef = useRef(null);
    const tableWrapperRef = useRef(null);
    const [openStepModal,setOpenStepModal]=useState(false);
        const[stepList,setStepList]=useState([]);
        const [stepListFromServer,setStepListFromServer]=useState([]);
        const[serverSteps,setServerSteps]=useState([]);
        const [flowchartSteps,setFlowchartSteps]=useState(null);;
        

          const TECH_HEAD = [  "Step Type", "Description","Media",];
 

        const location=useLocation();
        const path=location.pathname;
        const flowchartId=path.split("/")[3];




    const handleStepModal=()=>{
        setOpenStepModal((prev)=>!prev);
    }
 
    
 
    const HandleFetchAllSteps=async()=>{
        const response=await fetchAllSteps(flowchartId);
        if(response.status===200){
        setServerSteps(response.data);
        }


}
 

const handleChangeSearchTerm=()=>{}
 
 const handleDelete=(id)=>{
        console.log("qqqqqqqqqqqqqqqqqq",id)
     }

const handleLogData = async () => {
  try {
    if (!stepList || stepListFromServer.length === 0) {
      Swal.fire({
        text: `No steps available to upload`,
        icon: "error",
        draggable: true,
      });
      return;
    }

    // Sirf first step ka data le rahe hain
    const firstStep = stepListFromServer[0];
    console.log("media",firstStep.media)

    
     
      const formData = new FormData();
      formData.append("description", firstStep.description);
      formData.append("flowchart_id", firstStep.flowchart_id);
      formData.append("step_type", firstStep.step_type);
      formData.append("media", firstStep.media);

      console.log("formdata formdata",formData)

    // Agar media file object hai toh ye directly JSON mein nahi jayega, backend me handle karo accordingly
    // Warna agar media URL/string hai tab ye JSON me sahi jayega

    // const response = await createFlow(formData);
    const response=200;

    if (response.status === 201) {
      Swal.fire({
        title: `Success`,
        text: "Step uploaded Successfully",
        icon: "success",
        draggable: true,
      });
    }
  } catch (error) {
    Swal.fire({
      text: `Failed to upload step`,
      icon: "error",
      draggable: true,
    });
  }
};

 

  return (
    <>
     <div className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4">
                <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                    {/* <input
                        type="text"
                        placeholder="Search Technician"
                        className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                        onChange={handleChangeSearchTerm} // Call the function to handle search term change
    
                    /> */}
                    <div></div>
    
                    <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                        {/* Dropdown for selecting records */}
                        <select className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto" onClick={(e)=>setCustomEntry(e.target.value)}>
                            <option value="1">1</option>
                             <option value="5">5</option>
                            <option value="10">10</option>
    
                            <option value="20">20</option>
                            <option value="30">30</option>
                        </select>
    
                        {/* Export Button */}
                        <button className="flex w-full items-center gap-1 rounded-md bg-gray-200 px-4 py-2 text-sm text-gray-500 transition-all hover:shadow-xl sm:w-auto">
                            <span className="font-bold">
                                <BiExport size={15} />
                            </span>
                            Export
                        </button>
    
                        {/* Add Technician Button */}
                        <button
                            className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                            onClick={() => {
                                handleStepModal()
                            }}
                        >
                            <span className="font-bold">
                                <IoMdAdd size={15} />
                            </span>
                            Add New Step
                        </button>

                         
                       <Link to={`/create/transition/${flowchartId}`}>           
  <button
    className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
    onClick={() => {
      // Optional logic before navigating (if needed)
    }}
  >
    <span className="font-bold">Create Transition</span>
  </button>
</Link>

{/* this is for view the transition */}
   
 <Link to={`/view/transition/${flowchartId}`}>
  <button
    className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
    onClick={() => {
      // Optional logic before navigating (if needed)
    }}
  >
    <span className="font-bold">View Transition</span>
  </button>
</Link>

                    </div>
                </div>
                <hr className="mx-2" />
    
                <div className="overflow-x-auto mx-2">
                      {/* Top scroll bar */}
    
     {/* Top Scrollbar */}
      <div
        className="overflow-x-auto h-5"
        ref={topScrollRef}
        onScroll={(e) => {
          if (bottomScrollRef.current) {
            bottomScrollRef.current.scrollLeft = e.target.scrollLeft;
          }
        }}
      >
        <div />
      </div>
                    {/* Actual scroll container */}
        <div
        className="overflow-x-auto"
        ref={bottomScrollRef}
        onScroll={(e) => {
          if (topScrollRef.current) {
            topScrollRef.current.scrollLeft = e.target.scrollLeft;
          }
        }}
      > 
     <div ref={tableWrapperRef}> 
    
                   <table className="table-fixed w-full min-w-max text-center">
  <thead>
    <tr>
      {TECH_HEAD.map((head) => (
        <th key={head} className="border-b border-gray-300 p-4 w-[150px]">
          <Typography
            variant="medium"
            color="black"
            className="text-sm font-medium leading-none"
          >
            {head}
          </Typography>
        </th>
      ))}
    </tr>
  </thead>

  {!stepList && stepList ? (
    <TechnicianSkeleton />
  ) : stepList?.length <= 0 && !stepList ? (
    <tbody>
      <tr>
        <td
          colSpan={TECH_HEAD.length}
          className="py-10 text-center text-gray-500"
        >
          <NoDataFound />
        </td>
      </tr>
    </tbody>
  ) : (
    <tbody>
      {stepList.map(({ description, step_type, media }, index) => (
        <tr key={index} className="border-b border-gray-200 text-xs font-normal">
          <td className="py-2 pl-4 w-[150px]">{step_type}</td>
          <td className="py-2 pl-4 w-[150px] truncate">{description}</td>
          <td className="py-2 pl-4 w-[150px]">
            <div className="w-[140px] h-[100px] mx-auto flex items-center justify-center bg-gray-100 border rounded overflow-hidden">
              {media ? (
                media.type.startsWith('image/') ? (
                  <img
                    src={URL.createObjectURL(media)}
                    alt={media.name}
                    className="w-full h-full object-cover"
                  />
                ) : media.type.startsWith('video/') ? (
                  <video controls className="w-full h-full object-cover rounded">
                    <source src={URL.createObjectURL(media)} />
                  </video>
                ) : (
                  <span className="text-gray-400 text-xs italic text-center px-1">
                    {media.name}
                  </span>
                )
              ) : (
                <span className="text-gray-400 text-xs italic text-center px-1">
                  No media uploaded
                </span>
              )}
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  )}
</table>

    
                    </div>
                    </div>
                </div>
    
                <div className="flex w-full items-end justify-end">
                    {/* <Pagination
                        currentPage={pageInfo.currentPage}
                        totalPages={pageInfo.totalPages}
                        onPageChange={(page) =>
               setPageInfo((prev) => ({ ...prev, currentPage: page }))
    }
                    /> */}
                </div>
                <AddStepModal
                    isOpen={openStepModal}
                    setIsOpen={setOpenStepModal}
                   setStepList={setStepList}
                />
    
                 
            </div>

            <StepTable refresh={openStepModal}/>
    </>

    
     
 

      

 
    

         

  )
 
}

export default ViewIssue;
