import React, { useState ,useRef,useEffect } from 'react'
import i1 from "../../assets/product-image.jpg"
import { getCurrentClientLogAPI } from '../../api_services/clientLogService';
import Swal from 'sweetalert2';
import { fielUrl } from "../../config/url"
import Imageview from '../imageview/Imageview';
import { CalendarIcon, ClockIcon } from 'lucide-react';
import Flow from './Flow';
import { CircleChevronUp,CircleChevronDown  } from 'lucide-react';
import { attributes } from '@syncfusion/ej2-base';
import Loader from "../UiComponents/Loader"
import Pusher from 'pusher-js';
function formatDate(timestamp) {
  const date = new Date(timestamp);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-based
  const year = date.getFullYear();  return `${day}-${month}-${year}`; // Reverse format: DD-MM-YYYY
}

function formatTime(timestamp) {
  console.log("i am time formater--->", timestamp)
  const date = new Date(timestamp);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12; // Convert to 12-hour format
  const formattedMinutes = minutes.toString().padStart(2, '0'); // Ensure two-digit minutes
  return `${hours}:${formattedMinutes} ${ampm}`;
}



const Clientlogtracker = ({ callLogId,  callLogStatus,loader,setLoader ,fetchLog}) => {


  const [logTracker, setLogtracker] = useState();
  const [selectedImage, setSelectedImage] = useState(null);
  const scrollRef = useRef(null);
  const [atTop, setAtTop] = useState(false); // true = show up, false = down
   const [showScrollButton, setShowScrollButton] = useState(false);
   const [issueSolvedInfo,setIssueSolvedInfo]=useState();
   
 

 

const handleScrollBtnClick = (e) => {
  e.stopPropagation();

  if (atTop) {
    // Go to bottom
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  } else {
    // Go to top
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Now toggle
  setAtTop(!atTop);
  setShowScrollButton(true);
  console.log("the value of At Top", !atTop);
};


  const fetchCurrentClientLogs = async () => {
    try {setLoader(true);

      const response = await getCurrentClientLogAPI(callLogId);
      if (response.status == 200) {
        
        setLogtracker(response.data);
        // console.log("999999999",logTracker)
        setLoader((prev)=>!prev)
        setIssueSolvedInfo(response.data[0].issue_solved_info)
      } else {

      }
    } catch (err) {
      console.log(err);
    }
  }
  
  useEffect(() => {
    if (callLogId) {
      fetchCurrentClientLogs(callLogId);
    }
  }, [callLogId,fetchLog]);

//*********************** */ this is the socket  **********************************
 






  if (logTracker && logTracker.length > 0) {
}

  return (

    <div  id="topOfDiv"
  className={`${
    !callLogId ? 'bg-gray-500 cursor-not-allowed ' : ''
  }`}
>
  {loader && <Loader/>}

      <div   ref={scrollRef}  className={`bg-white space-y-4 h-[560px] overflow-auto touch-auto shadow-md rounded-lg p-4  border   ${
    !callLogId ? 'bg-gray-500 cursor-not-allowed pointer-events-none opacity-50' : ''
  }`}> 
  <div className=' flex flex-row items-center justify-between'>
        <h3 className="text-lg font-semibold mb-4 text-primary">Client Activity Log</h3>

          <p
  className={`text-sm font-semibold text-white rounded-2xl p-1.5 ${
    callLogStatus === "Active"
      ? "bg-[#FD9006]"
      : callLogStatus === "Resolved"
      ? "bg-[#36A458]"
      : callLogStatus === "Ticket_Raised"
      ? "bg-[#c2472c]"
      : ""
  }`}
>
  <span className="font-bold">
    {callLogStatus === "Active" ? "In progress" :  callLogStatus==="Ticket_Raised"? "Ticket Raised":callLogStatus}
  </span>
</p>




  </div>

        <div className="mt-2  mb-1 ">
         
           
            
            {logTracker && <div className='w-[35%] my-2 flex flex-wrap items-center justify-between gap-3 text-sm font-semibold'>
              <span className='text-primary'> Log Started At: </span> 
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
       
        {logTracker && <div className="mt-6 flex flex-col items-start justify-between px-4">
                            <div className="flex w-full gap-4 ">
                                <div className="flex w-full  gap-4  px-2  ">
                                <div className="flex-shrink-0 ">
  <p className="mb-3 text-primary font-semibold">Printer Error Log Image</p>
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
                        <p className="mb-3 font-semibold text-primary">Printer Damage Image</p>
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



        <div className="relative bg-gray-200 rounded-lg shadow-md">
          <div className="space-y-6  w-100 h-[800px]">
            {logTracker  && logTracker.length > 0 &&  (  <Flow logTracker={logTracker} />)}
      


      
      <button
  onClick={() => {
    // Scroll to top
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });

  }}
  className="fixed bottom-6 right-6 z-50 flex flex-col items-center justify-center gap-1 rounded-full bg-blue-600 p-3 text-white shadow-lg transition hover:bg-blue-700 hover:scale-105"
  aria-label="Scroll"
>
   <CircleChevronUp
  className={`h-5 w-5 cursor-pointer transform transition-transform duration-300 ${
    atTop ? 'rotate-180' : ''
  }`}
  onClick={(e) => {
    handleScrollBtnClick(e);
  }}
/>


 
</button>




            {callLogStatus == "Resolved" && (

<div className="w-full  rounded p-4 bg-gray-100">
  <h3 className="text-center font-bold text-gray-500 mb-4">Issue Resolved By</h3>

  <div className="flex flex-row w-full shadow-xl rounded-lg p-4 bg-white  mb-3">
    
    {/* Left Section */}
    <div className="w-1/2 grid grid-cols-2 gap-4 p-4">
      {/* Resolved By */}
      <div className="flex flex-col justify-start min-h-[60px]  border-r pr-4">
        <span className="text-primary text-sm font-medium mb-2 mt-2">Resolved By</span>
        <p className="text-gray-900 font-bold text-md">{issueSolvedInfo?.poc_name}</p>
        <p className="text-gray-900 font-bold text-md mt-2 ">{issueSolvedInfo?.poc_number}</p>
      </div>

      {/* Department */}
      <div className="flex flex-col justify-start min-h-[60px] text-center  border-r pr-4 pt-2">
        <span className="text-primary text-sm font-medium mt-0 mb-2">Department</span>
        <p className="text-gray-900 font-bold text-md">{issueSolvedInfo?.department?.department_name}</p>
      </div>
    </div>

    {/* Right Section */}
    <div className="w-1/2 flex flex-col items-center justify-center p-4">
      <p className="text-sm font-medium mb-3 text-primary">Solved Step Screenshot:</p>
      <div className="p-2 bg-white rounded-xl  shadow-md w-fit cursor-pointer hover:shadow-lg transition-shadow">
        <img
          src={`${fielUrl}${issueSolvedInfo?.issue_solved_step_file}`}
          alt="Solved Step"
          className="w-40 h-30 object-cover rounded-md"
          onClick={() => setSelectedImage(`${fielUrl}${issueSolvedInfo?.issue_solved_step_file}`)}
        />
      </div>
    </div>

  </div>
</div>

  
            )}

          </div>
        </div>
      </div>


      {/* showing the solved issue here  */}
      {
        issueSolvedInfo ?.length > 0 &&


        <div className='rounded-2xl overflow-hidden shadow-lg bg-white p-4'>
          <div className="bg-gray-100 p-4 rounded-lg shadow-xl ">
            <div className="flex justify-between mb-2">
              {/* <h3 className="text-lg font-semibold mb-4">Solved Issue</h3> */}
              {/* <p className="text-xs text-green-600">10/02/2025</p> */}
            </div>
            <div className="flex flex-col justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">
                  Issue Title
                  <span className="text-sm font-light">  </span>
                </p>
                <p className="text-sm font-semibold">
                  Issue  description:{" "}
                  <span className="text-sm font-light"> {logTracker?.issue_solved_info?.description}</span>
                </p>
              </div>
              <div className='flex flex-row items-center justify-between'>
                {logTracker?.steps[0]?.before_image && (
                  <img
                    src={`${fielUrl}${logTracker?.steps[0]?.before_image}`}
                    alt="Before"
                    className="w-20 h-12 rounded-md cursor-pointer hover:opacity-80 transition"
                    onClick={() => setSelectedImage(`${fielUrl}${logTracker?.steps[0]?.before_image}`)}
                  />
                )}
                {logTracker?.steps[0]?.after_image && (
                  <img
                    src={`${fielUrl}${logTracker?.steps[0]?.after_image}`}
                    alt="After"
                    className="w-20 h-12 rounded-md cursor-pointer hover:opacity-80 transition"
                    onClick={() => setSelectedImage(`${fielUrl}${logTracker?.steps[0]?.after_image}`)}
                  />
                )}

              </div>
            </div>
            {/* <p
      className={`text-xs font-semibold mt-1 ${
        log?.step_status === "Completed" ? "text-green-600" : "text-red-500"
      }`}
    >
      {log?.step_status}
    </p> */}
          </div>

        </div>
      }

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
