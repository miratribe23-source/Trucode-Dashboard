 import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
// import { deleteFlowChart, fetchAllSteps } from '../services/flowchartService';
import { fielUrl } from '../../config/url';
import Swal from 'sweetalert2';
import { BiExport } from "react-icons/bi";
import { step, Typography } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import { deleteFlowChart, fetchAllSteps, getFlowChartStepsFromServer } from '../../api_services/issueService';
import NoDataFound from '../UiComponents/NoDataFound';
import Loader from '../UiComponents/Loader';

const StepTable = ({isOpen,setSelectedMedia,refresh}) => {
      const topScrollRef = useRef(null);
        const bottomScrollRef = useRef(null);
        const tableWrapperRef = useRef(null);
  const [stepList,setStepList]=useState([]);
  const[loadAgain,setLoadAgain] = useState(false)
  const [loading,setLoading] = useState(false);;
  const location=useLocation();
  const id=location.pathname.split("/")[3];
  console.log("-------------------- ",id);
   const TECH_HEAD = [  "Step Type", "Description","Media","Action"];

   const handleDelete = async (id) => {
  console.log("your deleted id is", id);

  const result = await Swal.fire({
    title: 'Are you sure?',
    text: 'If you delete this step, you will have to link all steps again.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  });
  if (result.isConfirmed) {
    try {
      const response = await deleteFlowChart(id);
      if(response.status === 200) {
      
      Swal.fire('Deleted!', 'The step has been deleted.', 'success');
      setLoadAgain(prev=>!prev)


      }
    } catch (error) {
      console.error("Error deleting step:", error);
      Swal.fire('Error!', 'There was an issue deleting the step.', 'error');
    }
  }
};

  const fetchStepsFromServer=async()=>{
    try {
      setLoading(prev=>!prev)
      const response=await fetchAllSteps(id);
      if(response.status===200){
        setStepList(response.data); 
      setLoading(prev=>!prev)
      }

      
    } catch (error) {
      console.log(error);
      
    }
  }
  useEffect(()=>{
    fetchStepsFromServer()

  },[id,isOpen,refresh,loadAgain])
 
  console.log("22222222222222",stepList)

  return (
 <dPreviously Created Stepsiv className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4">
                <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                     <h3 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-4">
                        Previously Created Steps
                        </h3>

     
                </div>
                <hr className="mx-2" />
    
                <div className="overflow-x-auto mx-2">
    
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
    { 
    loading? (<Loader/>):
        stepList && stepList.length > 0 ? (
             <table className=" table-auto w-full min-w-max  text-left">
        <thead>
            <tr>
                {TECH_HEAD.map((head) => (
                    <th key={head} className="border-blue-gray-100 border-b p-4">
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
                {stepList?.map(
                    (
                        { 
                                  id, flowchart_code, description, step_type, media


                        },
                        index
                    ) => {
                         
    
                        return (
                            <tr
                                key={index}
                                className="border-blue-gray-50 border-b text-xs font-normal "
                            >
                                <td className="py-2 pl-4  max-w-[100px]">{step_type}</td>
                                <td className="py-2 pl-4  max-w-[100px]">{description}</td>
                                <td className="py-2 pl-4 max-w-[100px] mr-3 ">
                                    <div className="w-[150px] h-[100px] mx-auto flex items-center justify-center bg-gray-100 border rounded overflow-hidden">
  {media ? (
    media.media_type.startsWith('image/') ? (
      <img
        src={`${fielUrl}${media.media_path}`}
        alt="step-media"
        className="w-full h-full object-cover"
      />
    ) : media.media_type.startsWith('video/') ? (
      <video controls className="w-full h-full object-cover rounded">
        <source src={`${fielUrl}${media.media_path}`} type={media.media_type} />
      </video>
    ) : (
      <span className="text-gray-400 text-xs italic text-center px-1">
        Unsupported media type
      </span>
    )
  ) : (
    <span className="text-gray-400 text-xs italic text-center px-1">
      No media uploaded
    </span>
  )}
</div>




                                </td>
                                 
    
                                
                             
                                   <td className="py-2 pl-4 max-w-[100px]">
                                     <button class="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded shadow" onClick={ ()=> handleDelete(id)}>
                 Delete
                                        </button>

    
                                   </td>
                                
                            </tr>
                        );
                    }
                )}
            </tbody>
        )}
                </table>

        ):(<div className=' mb-8'> 
            <NoDataFound/>
        </div>)
    }
                   
    
                    </div>
                    </div>
                </div>
    
                
            </dPreviously>
  );
};

export default StepTable;
