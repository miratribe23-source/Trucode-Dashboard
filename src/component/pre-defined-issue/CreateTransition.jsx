  import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
// import { fetchAllSteps, getFlowChartName, linkTheSteps } from '../services/flowchartService';
// import { getAllFlow } from '../services/TableService';
import Swal from 'sweetalert2';
import { BiExport } from "react-icons/bi";
import { IoIosAddCircleOutline, IoMdAdd } from "react-icons/io";
import { fetchAllSteps, getAllFlow, getAllStepsForIssue, getFlowChartName, linkTheSteps } from '../../api_services/issueService';
import { Typography } from '@material-tailwind/react';
 import Loader from "../UiComponents/Loader"
import NoDataFound from '../UiComponents/NoDataFound';
import { PlayCircleIcon } from 'lucide-react';
import PreDefinedTableTransition from './PreDefinedTableTransition';
// import ViewLinks from './ViewLinks';
// import GraphicalView from './GraphicalView';

const CreateTransition = () => {
  const location = useLocation();
  const navigate=useNavigate();
  const [serverSteps, setServerSteps] = useState([]);
  const [allIssues, setAllIssues] = useState([]);
  const [allTransition, setAllTransition] = useState([]);
  const [refreshLinkedSteps,setRefreshLinkedSteps]=useState(false);
    const [flowchartName,setFlowChartName]=useState(null);;
    const [loading,setLoading]=useState(false);;
    const[refrsh,setRefresh]=useState(false)


  const TECH_HEAD = [ "Step Type","Step", "Condition", "Category", "Next Step", "Action"];
  const flowchartId = location.pathname.split('/')[3];
  
  const handleSaveLinks=async()=>{
    const cleanedArray = allTransition.map(({ step_type, ...rest }) => rest);

    const payload={transitions:cleanedArray}
    try {
      const response=await linkTheSteps(payload);
      console.log("4444444444444",response)
      // const response={}
      // const response =200;

      if(response.data.Status===false){
         Swal.fire({
    icon: 'warning',
    title: 'Cannot Add New Transition',
    text: 'Please delete the previously created transitions before adding a new one.',
    confirmButtonColor: '#3085d6',
    confirmButtonText: 'OK'
     });
      }
      
      else if(response.status === 201) {
        setRefreshLinkedSteps(prev=>!prev);
         Swal.fire({
        title: `Success`,
        text: "Links Created Successfully!!!",
        icon: "success",
         draggable: true,
         });

      }
      navigate(1)

    }
     catch (error) {
       Swal.fire({
        text: `Failed to create Links`,
        icon: "error",
        draggable: true,
      });

    }
  }
  const HandleFetchAllSteps = async () => {
    setLoading(prev=>!prev);
    const response = await fetchAllSteps(flowchartId);
    // console.log("999999999999999999999",response.data)
    if (response.status === 200) {
      setServerSteps(response.data);
      setLoading(prev => !prev);
    }
  };

  const fetchAllIssues = async () => {
    try {
      const response = await getAllFlow();
      if (response.status === 200) {
        setAllIssues(response.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

   const getTheFlowNameFromServer=async()=>{
    try {
      const response=await getFlowChartName(flowchartId);
      if (response.status===200){
        setFlowChartName(response.data);
  
      }
    } catch (error) {
  
      
    }
  }

  const fetchAllLinkedSteps=async(flowchartId)=>{
    try {
      const response= await getAllStepsForIssue(flowchartId);
      console.log("response")
    } catch (error) {
      
    }
  }


  useEffect(() => {
    HandleFetchAllSteps();
    fetchAllIssues();
    getTheFlowNameFromServer();

  }, []);

  // Initialize with one row
  useEffect(() => {
    if (serverSteps.length > 0) {
      setAllTransition([
        {
          flowchart_id:flowchartId,
          current_step_id: "",
          condition: "",
          next_step_id: "",
          category: "Steps",
        },
      ]);
    }
  }, [serverSteps]);

  const updateTransitionField = (index, field, value) => {
    setAllTransition((prev) =>
      prev.map((transition, i) =>
        i === index ? { ...transition, [field]: value } : transition
      )
    );
  };

 const handleDeleteClick = () => {
  const updatedTransitions = allTransition.slice(0, -1); // remove last item
  console.log("updagtedTrans",updatedTransitions)
  setAllTransition(updatedTransitions);
};

  const handleNextClick = () => {
    setAllTransition((prev) => [
      ...prev,
      {
        flowchart_id:flowchartId,
        current_step_id: "",
        condition: "",
        next_step_id: "",
        category: "Steps",
      },
    ]);
  };
  
  const handleDeleteTransition=()=>{
    console.log("flowChartId-->",flowchartId);
    // const response=await 

    
  }
 
    // serverSteps.find(step => step.id === transition.current_step_id)?.step_type || "—"
    // const t=serverSteps.find((step)=>step.id===allTransition.current_step_id);

  return (
     <div className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4">
          <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                       <div></div>
        
                        <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                            {/* Dropdown for selecting records */}
                           
         
                             {
                              allTransition.length > 0 &&
                              <> 
                              
                              <button
                                className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                                onClick={() => {
                                    handleSaveLinks()
                                }}
                            >
                                <span className="font-bold">
                                </span>
                                Save Transitions
                            </button>

                             
                            </>


                             }
                            
                        </div>
                    </div>
                   <div className="mb-5">
  {/* Show loader if loading */}
  {loading ? (
    <Loader />
  ) : serverSteps && serverSteps.length > 0 ? (
    <table className="table-auto w-full min-w-max text-left">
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
      <tbody>
        {allTransition.map((transition, index) => (
          <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
          <td>
         {
            serverSteps.find(step => String(step.id) === String(transition.current_step_id))?.step_type || "—"
         }
        </td>



            {/* Current Step */}
            <td className="p-3 border border-gray-200">
              <select
                className="max-w-[200px] border rounded px-2 py-1 text-sm"
                value={transition.current_step_id}
                onChange={(e) =>{
                   const selectedStep = serverSteps.find(
    (stepOption) => stepOption.id.toString() === e.target.value
  );
                  updateTransitionField(index, "current_step_id", e.target.value)
                  
         updateTransitionField(index, "step_type", selectedStep.step_type);
  

                }
                }
                

              >
                <option value="">Select Step</option>
                {serverSteps.map((stepOption) => (
                  <option key={stepOption.id} value={stepOption.id}>
                    {stepOption.description.length > 60
                      ? stepOption.description.slice(0, 60) + "..."
                      : stepOption.description}
                  </option>
                ))}
              </select>
            </td>

            {/* Condition */}
            {/* <td className="p-3 border border-gray-200">
              <select
                value={transition.condition}
                onChange={(e) =>
                  updateTransitionField(index, "condition", e.target.value)
                }
                className="w-[120px] border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="">Select</option>
                <option value="YES">YES</option>
                <option value="NO">NO</option>
                <option value="ALWAYS">ALWAYS</option>
              </select>
            </td> */}
{/* *******************************************Condition******************************************* */}
 <td className="p-3 border border-gray-200">
  {(() => {
    const currentStep = serverSteps.find(
      (step) => String(step.id) === String(transition.current_step_id)
    );
    const isQuestion = currentStep?.step_type === "Question";

    return (
      <select
        value={transition.condition}
        onChange={(e) =>
          updateTransitionField(index, "condition", e.target.value)
        }
        className="w-[120px] border border-gray-300 rounded px-2 py-1 text-sm"
      >
        <option value="">Select</option>
        <option value="YES" disabled={!isQuestion}>
          YES
        </option>
        <option value="NO" disabled={!isQuestion}>
          NO
        </option>
        <option value="ALWAYS" disabled={isQuestion}>
          ALWAYS
        </option>
      </select>
    );
  })()}
</td>


{/* *******************************************Condition******************************************* */}


            {/* Category */}
            <td className="p-3 border border-gray-200">
              <select
                value={transition.category}
                onChange={(e) =>
                  updateTransitionField(index, "category", e.target.value)
                }
                className="w-[120px] border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="steps">Steps</option>
                <option value="flow">Flow</option>
              </select>
            </td>

            {/* Next Step */}
            <td className="p-3 border border-gray-200">
              <select
                value={transition.next_step_id}
                onChange={(e) =>
                  updateTransitionField(index, "next_step_id", e.target.value)
                }
                className="w-[180px] border border-gray-300 rounded px-2 py-1 text-sm"
              >
                <option value="">Select Next Step</option>
                {(transition.category === "flow" ? allIssues : serverSteps).map((item) => {
                  const label = item.title || item.description;
                  const displayLabel =
                    label.length > 70 ? label.slice(0, 70) + "..." : label;

                  return (
                    <option key={item.id} value={item.id}>
                      {displayLabel}
                    </option>
                  );
                })}
              </select>
            </td>

            {/* Action */}
            <td className="p-3 border border-gray-200 text-center">
              {index === allTransition.length - 1 && (
                <>
                  <button
                    type="button"
                    onClick={handleNextClick}
                    className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-4 py-2 mr-2"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteClick}
                    className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 py-2"
                  >
                    Delete
                  </button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <NoDataFound />
  )}
</div>
                    <PreDefinedTableTransition setRefreshLinkedSteps={setRefreshLinkedSteps} refreshLinkedSteps={refreshLinkedSteps} />



    </div>
       
 
  );
};

export default CreateTransition;
