 import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Typography } from '@material-tailwind/react';
import { deleteTheFlowChartTransition, getAllStepsForIssue } from '../../api_services/issueService';
import Swal from 'sweetalert2';
import NoDataFound from '../UiComponents/NoDataFound';

const PreDefinedTableTransition = ({setRefreshLinkedSteps,refreshLinkedSteps}) => {
    const navigate=useNavigate()
  const location = useLocation();
  const flowchartId = location.pathname.split('/')[3];
  const [allSteps, setAllSteps] = useState([]);
  const TECH_HEAD = ["Step Type", "Step", "Condition", "Category", "Next Step"];

  const fetchSteps = async () => {
    try {
      const response = await getAllStepsForIssue(flowchartId);
      setAllSteps(response.data);
    } catch (e) {
      console.error("Fetch error:", e);
    }
  };

const handleDeleteTransition = async () => {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "Do you want to delete all transitions for this flow? This action cannot be undone.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',    // red button
    cancelButtonColor: '#3085d6',   // blue button
    confirmButtonText: 'Yes, delete all!',
    cancelButtonText: 'Cancel'
  });
  if (result.isConfirmed) {
    try {
      const response = await deleteTheFlowChartTransition(flowchartId);
      if(response.status==200) {
        Swal.fire(
        'Deleted!',
        'All transitions have been deleted.',
        'success'
      );
 
setRefreshLinkedSteps(prev=>!prev)

      }
      
      // Optional: handle any state updates or UI refresh here
    } catch (error) {
      Swal.fire(
        'Error!',
        'Failed to delete transitions. Please try again.',
        'error'
      );
    }
  }
};

// Dummy delete function, replace with actual logic
const deleteAllTransitionsForFlow = () => {
  console.log("All transitions deleted for this flow.");
  // Your deletion code here (e.g., API call, state update)
};

  useEffect(() => {
    fetchSteps();
  }, [flowchartId,refreshLinkedSteps]);

  return (
    <div className='bg-gray-100 mt-5'>
     <div className="flex items-center justify-between w-full mb-4  px-4 py-2">
  <h3 className="text-xl font-semibold text-gray-800">
    Previously Created Links
  </h3>

  <button
    className="flex items-center gap-1 rounded-md bg-red-600 px-3 py-1 text-sm text-white transition-all hover:shadow-xl hover:bg-red-700"
    onClick={() => handleDeleteTransition()}
  >
    <span className="font-bold">Delete</span>
    Transition
  </button>
</div>


      <table className="table-auto w-full min-w-max text-left">
        <thead>
          <tr>
            {TECH_HEAD.map((head) => (
              <th key={head} className="border-blue-gray-100 border-b p-4">
                <Typography
                  variant="paragraph"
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
  {allSteps.length > 0 ? (
    allSteps.map((transition, index) => (
      <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
        {/* Step Type */}
        <td className="p-3 border border-gray-200">
          {transition.step_type || "—"}
        </td>

        {/* Current Step */}
        <td className="p-3 border border-gray-200 max-w-[350px] whitespace-normal break-words">
          {transition.current_step_name}
        </td>

        {/* Condition */}
        <td className="p-3 border border-gray-200">
          {transition.condition}
        </td>

        {/* Category */}
        <td className="p-3 border border-gray-200">
          {transition.category}
        </td>

        {/* Next Step */}
        <td className="p-3 border border-gray-200 max-w-[350px] whitespace-normal break-words">
          {transition.next_step_name || "—"}
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td colSpan={5}>
        <div className="flex justify-center items-center py-6">
          <NoDataFound />
        </div>
      </td>
    </tr>
  )}
</tbody>


      </table>
    </div>
  );
};

export default PreDefinedTableTransition;
