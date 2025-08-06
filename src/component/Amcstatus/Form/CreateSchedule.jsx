import React, { useEffect, useState } from 'react'
import { IoMdClose } from 'react-icons/io';
import { motion } from 'framer-motion';
import { fetchCurrentAMCPlanInfo } from '../../../api_services/amcServices';
import { format } from "date-fns";
import Swal from 'sweetalert2';
import DatePicker from "react-datepicker";
import { createPreventiveSchedule } from '../../../api_services/maitainceVisitScheduleService';
import { containsClass } from '@syncfusion/ej2-base';


const CreateSchedule = ({ isOpen, setIsOpen, currentClientId, setCurrentClientId, currentProductId, setCurrentProductId ,maintainceId }) => {
    console.log("hello Ji current Client",currentProductId)
    console.log("hello your lovely maintainceId",maintainceId)
    const [currentPlanData,setCurrentPlanData]=useState("");
    const[selectedDate,setSelectedDate]=useState("");
    const [allScheduledDates, setAllScheduledDates] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editedDate, setEditedDate] = useState(null);
    const totalDates=currentPlanData?.preventive_visits;

const fetchClientCurrentAMCPlan=async()=>{
    try {
        const response = await fetchCurrentAMCPlanInfo(currentProductId);
const lastResp = response.data.data[response.data.data.length - 1];
      setCurrentPlanData(lastResp);


        
    } catch (error) {
        
    }
}

const handleAddDate = (date) => {
  if (!date) {
    alert("Please select a valid date.");
    return;
  }
  const formatted = format(date, "yyyy-MM-dd");
  setAllScheduledDates([...allScheduledDates, formatted]);
  setSelectedDate(null);
};

const handleSaveDate = (index) => {
  if (!editedDate) {
    alert("Please select a valid date.");
    return;
  }
  const updatedDates = [...allScheduledDates];
  updatedDates[index] = format(editedDate, "yyyy-MM-dd");
  setAllScheduledDates(updatedDates);
  setEditingIndex(null);
  setEditedDate(null);
};
function formatDate(dateString) {
   if(dateString==null){
    return "-";
  }
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}


const handleCloseModa=()=>{
  console.log("model is closing....");
  setCurrentClientId(null);
  setCurrentProductId(null);
  setIsOpen(false);
  setAllScheduledDates([]);
  setSelectedDate("")


}
const handleUpdateDates= async()=>{
  try {
    const data={
      maintenance_visit_detail_id:maintainceId,
      preventive_visits:allScheduledDates
    }
  console.log("bro bro bro",data);
 
  const response=await createPreventiveSchedule(data);
  console.log("server respnse is here-->",response)
  if(response.status===201){
    Swal.fire({
      icon: 'success',
      title: 'Schedule Created',
      text: 'The schedule has been successfully created.',
      confirmButtonColor: '#3085d6'
    });
  }
  setAllScheduledDates([])
  setIsOpen()
    
  } catch (error) {
    console.log("error error errror-->",error)
    
    Swal.fire({
      icon: 'error',
      title: 'Schedule Failed',
      text: `${error.data.message}`,
      confirmButtonColor: '#d33'
    });
    
    
    
  }
 
}

console.log("current plan is ---->",currentPlanData)
// console.log("Brother your all shceduesl are here  ---->",allScheduledDates)
    useEffect(()=>{
        fetchClientCurrentAMCPlan()
    },[currentProductId])
  return (
    <>
    {isOpen && (
        // <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4">
        <div className="fixed inset-0 z-50 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 p-4 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative w-full max-w-lg rounded-lg bg-white  shadow-lg"
            > 
             <button
                            onClick={() => {
                              handleCloseModa();
                               
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <div className="w-full  flex justify-center items-center mb-3  text-white bg-[#3986DA] h-12">
  <h2 className="text-xl font-medium text-white">Create Schedule</h2>
</div>

                        <form
                            // onSubmit={handleSubmit}
                             onSubmit={(e) => e.preventDefault()}
                            className="space-y-4 p-7"> <div className='flex flex-row justify-between'>  
                            <div className='text-gray-500'> <span className='font-bold text-base text-gray-500'>
                               Plan Name : </span > <span className='font-bold text-gray-900 text-base'>{currentPlanData?.amc_renewal?.maintenance_plan?.plan_name
                               }</span> </div>
                            <div className=''><span className='font-bold text-base text-gray-500'> Plan Duration :</span> 
                            <span className='font-bold text-gray-900 text-base'> 
                            {currentPlanData?.amc_renewal?.maintenance_plan?.plan_validity

                               }
                              </span> </div>

                        
                        </div>

                        <div className='flex flex-row justify-between '> 
                        <div > <span className='font-bold text-base text-gray-500' > AMC Renew Date :</span> <span className='font-bold text-gray-900 text-base'>{formatDate( currentPlanData?.amc_renewal?.created_at)}</span> </div>
                        <div className=''> <span className='font-bold text-base text-gray-500'>Paid Amount :  </span>  <span className='font-bold text-gray-900 text-base'>Rs,   {currentPlanData?.amc_renewal?.maintenance_plan?.total_amount
 } </span>  </div>
                        </div>


                            <div className='flex flex-row justify-between '>
                                <div>
                                    <h3 className='font-bold text-base text-gray-500'>No Of Preventive Visit's :</h3>
                                    <h3 className='font-bold text-gray-900 text-base'>{currentPlanData?.preventive_visits
                                    }</h3>
                                </div>

                                {/* end of first section */}
                                <div>
                                    <h3 className='font-bold text-base text-gray-500'>No Of Corrective  Visit's :</h3>
                                    <h3 className='font-bold text-gray-900 text-base'>{currentPlanData?.corrective_visits}</h3>
                                </div>

                            </div>
                            <hr />
                            <div className='flex flex-row  justify-left items-center '>
                            <div >
  <label className="block text-sm text-gray-600 ml-1">AMC Start Date</label>
  <DatePicker
    selected={selectedDate ? new Date(selectedDate) : null}
    onChange={(date) => setSelectedDate(date ? format(date, "yyyy-MM-dd") : null)}
    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    dateFormat="yyyy-MM-dd"
    placeholderText="Select a date"
  />
</div>

<div>
<button
  onClick={() => {
    if (selectedDate) {
      handleAddDate(selectedDate);
    } else {
      alert("Please select a valid date before scheduling.");
    }
  }}
  disabled={allScheduledDates.length === totalDates}
  className="bg-primary mt-5 ml-4  hover:bg-primary/90 text-white text-xs font-semibold py-1 px-2 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg"
>
  Schedule
</button>

</div>

                                                                    


                            </div>
                            <div className="flex flex-col  p-2">
  {/* {allScheduledDates.map((date, index) => (
    <div key={index} className="py-1">
      {date} <button className='bg-primary hover:bg-primary/90 text-white text-xs font-semibold py-1 px-2 rounded disabled:opacity-50 disabled:cursor-not-allowed'>Edit</button>
    </div>
  ))} */}
    {/* Display/edit scheduled dates */}
    <div className="flex flex-col border-t p-2">
    {allScheduledDates.map((date, index) => (
          <div key={index} className="py-1 flex items-center gap-2">
            {editingIndex === index ? (
              <>
             <DatePicker
  selected={editedDate ? new Date(editedDate) : null}
  onChange={(d) => setEditedDate(d)}
  dateFormat="yyyy-MM-dd"
/>
                <button
                  onClick={() => handleSaveDate(index)}
                  className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold py-1 px-2 rounded"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{format(date, "yyyy-MM-dd")}</span>
                <button
                  onClick={() => {
                    setEditingIndex(index);
                    setEditedDate(date);
                  }}
                  className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold py-1 px-2 rounded"
                >
                  Edit
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      
    <button
    onClick={() => handleUpdateDates()}
    className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold py-1 px-2 rounded"
  >
    Create Schedules
  </button>
 
     
    </div>
  

                        </form>
            </motion.div>
            </div>
            )}     
    </>
  )
}

export default CreateSchedule
