import React, {useState, useEffect} from 'react'
import { getCurrentClientLogAPI } from '../../../api_services/clientLogService';
import Swal from 'sweetalert2';
import {fielUrl}from "../../../config/url"
import { CalendarIcon, ClockIcon } from 'lucide-react';
import Flow from '../../Client log/Flow';
import Imageview from '../../imageview/Imageview';

function formatDate(timestamp) {
   if(timestamp==null){
    return "-";
  }
  const date = new Date(timestamp);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-based
  const year = date.getFullYear();
  return `${day}-${month}-${year}`; // Reverse format: DD-MM-YYYY
}

function formatTime(timestamp) {
   if(timestamp==null){
    return "-";
  }
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12; // Convert to 12-hour format
  const formattedMinutes = minutes.toString().padStart(2, '0'); // Ensure two-digit minutes

  return `${hours}:${formattedMinutes} ${ampm}`;
}
const Clientlogtracker = ({callLogId,clientProductId,fetchLog}) => {
  console.log("this is the given Ids-->",callLogId,clientProductId,)
  const [logTracker, setLogtracker] = useState();
  const [callLogStatus,setCallLogStatus]=useState()
    const [selectedImage, setSelectedImage] = useState(null);

  const fetchCurrentClientLogs = async() =>{
    try{
      let id =  callLogId;
        const response = await getCurrentClientLogAPI(callLogId);
        
      if(response.status == 200){
        setLogtracker(response.data);
        setCallLogStatus(response.data[0].status)
      }else{
        Swal.fire({
          title:'Error',
          text:'Something Went Wrong',
          icon:'error',
          draggable: true,
        })
      }
    }catch(err){
      console.log(err);
    }
  }
 





















  useEffect(()=>{
    if(callLogId){
      fetchCurrentClientLogs(callLogId);
    }
  },[callLogId,fetchLog])
console.log("eeeeeeeeeeeeeeee",selectedImage)
  return (
   
<div className="space-y-4  max-h-[400px] sm:max-h-[600px] md:max-h-[800px] lg:max-h-[1000px]  overflow-auto touch-auto shadow-md rounded-lg p-4 bg-[#efeee8] ">
<h3 className="text-lg font-semibold mb-4">Client Activity Log</h3>
<div className="mt-2 mb-3">
<p className="text-sm font-semibold">
  
{/* Status: <span className="text-red-500 font-bold">-</span> */}

{
  logTracker && (
     <p 
  className={`w-[30%] text-sm font-semibold text-center text-white rounded-2xl p-1.5 ${
     logTracker[0]?.status === "Active"
      ? "bg-[#FD9006]"
      :  logTracker[0]?.status === "Resolved"
      ? "bg-[#36A458]"
      :  logTracker[0]?.status === "Ticket_Raised"
      ? "bg-[#c2472c]"
      : ""
  }`}
>
  <span className="font-bold">
    { logTracker[0].status === "Active" ? "In progress" :  callLogStatus==="Ticket_Raised"? "Ticket Raised":callLogStatus}
  </span>
</p>
  )
}

</p>

   
              {logTracker && <div className='w-full my-2 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold  '>
                <span className="text-gray-500 font-bold">{logTracker[0]?.created_at && 
                <div className='flex flex-wrap items-center gap-3'>                                                <CalendarIcon className="h-5 w-5 text-gray-500" />
                <p className="text-sm font-semibold">              {formatDate(logTracker[0]?.created_at)}
                </p>
                <ClockIcon className="h-5 w-5 text-gray-500" />
  
                <p className="text-sm font-semibold">              {formatTime(logTracker[0]?.created_at)}
                </p>
  </div>}</span>
            
              </div>}
              </div>

<div className=' mb-3' > 
   {logTracker && <div className="mt-6 flex flex-col items-start justify-between px-4">
                              <div className="flex w-full gap-4 ">
                                  <div className="flex w-full  gap-4  px-2  ">
                                  <div className="flex-shrink-0 ">
    <p className="mb-3 text-primary font-semibold"> Error Log Image</p>
    {logTracker?.[0]?.printer_error_log_image ? (
      <div className="p-2 bg-white rounded-xl  shadow-md w-fit cursor-pointer hover:shadow-lg transition-shadow">
        <img
          src={`${fielUrl}${logTracker?.[0]?.printer_error_log_image}`}
          alt="Error Log"
          className="h-24 w-36 object-cover rounded-md"
          onClick={() => setSelectedImage(`${fielUrl}${logTracker?.[0]?.printer_error_log_image}`)}
        />
      </div>
    ) : (
      <p className="text-primary">No image data available</p>
    )}
  </div>
  
                                  </div>
                                  <div className='border-r-2'> </div>
                                  <div className="flex w-full items-center gap-4 px-12 ">
                                  <div className="flex-shrink-0">
                          <p className="mb-3 font-semibold text-primary">Damage Image</p>
    {logTracker?.[0]?.damage_print_image ? (
      <div className="p-2 bg-white rounded-xl  shadow-md w-fit cursor-pointer hover:shadow-lg transition-shadow">
        <img
          src={`${fielUrl}${logTracker?.[0]?.damage_print_image}`}
          alt="Error Log"
          className="h-24 w-36 object-cover rounded-md"
          onClick={() => setSelectedImage(`${fielUrl}${logTracker?.[0]?.damage_print_image}`)}
        />
      </div>
    ) : (
      <p className="text-gray-500">No image data available</p>
    )}
  </div>
  
                                  </div>
                              </div>
                          </div>}


</div>


<div>



</div>


<div className="relative   h-[800px]">
<div className="space-y-6 ">

 
    {logTracker  &&   (  <Flow logTracker={logTracker} />)}
</div>
</div>
{selectedImage && (
        <Imageview
          imageSrc={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
</div>
  )
}

export default Clientlogtracker
