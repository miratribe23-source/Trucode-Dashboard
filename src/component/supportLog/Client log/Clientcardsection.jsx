import React, { useEffect, useRef, useState } from "react";
import { MdAddCall } from "react-icons/md";
import { getAllClientLogAPI, getAllClientLogForSupportIdAPI, getClientLogBySupportIdAPI, PickSingleClientLogForSupportIdAPI } from "../../../api_services/clientLogService";
import { useDispatch, useSelector } from "react-redux";
import { setCallLogData } from "../../../store/callLogSlice/callLogSlice";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { Bell, ChevronsLeft, Moon, Search, Sun } from "lucide-react";
import { IoMdClose } from "react-icons/io";
import { CgFlagAlt } from "react-icons/cg";

import AddCallLog from "./forms/AddCallLog";
const tickets = [
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Active",
        pickedBy: "Sahil",
        bgColor: "bg-blue-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Resolved",
        pickedBy: "Neha",
        bgColor: "bg-green-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Raised",
        pickedBy: "Nikhil",
        bgColor: "bg-red-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Active",
        pickedBy: "Sahil",
        bgColor: "bg-blue-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Resolved",
        pickedBy: "Neha",
        bgColor: "bg-green-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Raised",
        pickedBy: "Nikhil",
        bgColor: "bg-red-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Active",
        pickedBy: "Sahil",
        bgColor: "bg-blue-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Resolved",
        pickedBy: "Neha",
        bgColor: "bg-green-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Raised",
        pickedBy: "Nikhil",
        bgColor: "bg-red-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Active",
        pickedBy: "Sahil",
        bgColor: "bg-blue-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Resolved",
        pickedBy: "Neha",
        bgColor: "bg-green-100",
    },
    {
        id: "#42",
        name: "Mourya Steels",
        status: "Raised",
        pickedBy: "Nikhil",
        bgColor: "bg-red-100",
    },
];

export const Clientcardsection = ({ clientProductId, setClientProductId, callLogId, setRefresh,refresh,setCollapsedOne, collapsedOne,fetchLog }) => {
    const dispatch = useDispatch();
    const [isCallLogOpen, setIsCallLogOpen] = useState(false);
    const [callSupportId, setCallSupportId] = useState();
    const [clientLogId, setClientLogId] = useState();
    const [showDivIndex, setShowDivIndex] = useState(null); // Track active dropdown
    
    const divRef = useRef(null);
    const clientLogs = useSelector((state) => state.callLogs.data);
    // Toggle dropdown for individual ticket
    const handleLog = (index) => {
        setShowDivIndex((prevIndex) => (prevIndex === index ? null : index));
    };

const handlePickBtnClick=async(clientLogId)=>{
    try {
    const response=await PickSingleClientLogForSupportIdAPI(clientLogId,callSupportId);

if(response.status === 200) {
     Swal.fire({
    icon: 'success',
    title: 'Picked!',
    text: 'Client log is picked by you',
    confirmButtonText: 'OK'
  });
  setRefresh((prev)=>!prev)
}      
    } catch (error) {
         Swal.fire({
    icon: 'error',
    title: 'Oops...',
    text: 'Failed to pick client log. Please try again!',
    confirmButtonText: 'Retry',
  });
    }
}


    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (divRef.current && !divRef.current.contains(event.target)) {
                setShowDivIndex(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    useEffect(() =>{
         const cs = JSON.parse(localStorage.getItem('call_support'));
   
        setCallSupportId(cs.id)

    },[])
  

    const fetchAllClientLogs = async (call_support_id) => {
        try {
            // const response = await getClientLogBySupportIdAPI(call_support_id);
            const response=await getAllClientLogForSupportIdAPI()
            if (response.status == 200) {
                dispatch(setCallLogData({ data: response.data.reverse() }));
            } else {
                // Swal.fire({
                //     title: "Error",
                //     text: "Something Went Wrong",
                //     icon: "error",
                //     draggable: true,
                // });
            }
        } catch (err) {
            console.log(err);
        }
    };
    useEffect(() => {
        const call_support_id = localStorage.getItem("call_support_id");
        fetchAllClientLogs(call_support_id);
    }, [refresh,fetchLog]);
  
   
    return (
        <>
            
       <div
  className={`relative transition-all duration-500 ease-in-out w-full  ${
    collapsedOne ? 'lg:w-[12%]' : 'lg:w-1/3'
  }`}
>
  <button
    className="absolute -right-2 -top-2 btn-ghost size-6 p-1 bg-primary rounded-full
               text-white hover:text-primary w-8 h-8 mb-5 3xl:hidden"
    onClick={() => setCollapsedOne(!collapsedOne)}
  >
    <ChevronsLeft className={`${collapsedOne ? 'rotate-180' : ''}`} />
  </button>

  {/* Transition wrapper */}
  <div
     
    
  >
    {/* Conditional content (just hides visually, but stays in DOM) */}
    {collapsedOne ? ( 

     <div className="mb-4 rounded-lg p-4 shadow-md bg-[#e2fffe] ">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">New Call Logs</h3>
        </div>

        <div className="max-h-[880px] touch-auto space-y-4 overflow-auto">
         {clientLogs?.map((clientLog, index) => (
  <div
    key={index}
    className={`relative cursor-pointer rounded-lg px-8 py-3 text-white ${
      clientLog?.tickets?.[0]?.ticket_status === "New"
                                ? "bg-[#006aff]" // Blue
                                : clientLog?.tickets?.[0]?.ticket_status === "Closed"
                                ? "bg-[#54c104]" // Green
                                : clientLog?.tickets?.[0]?.ticket_status === "Ongoing"
                                ? "bg-[#fa8e40]" // Yellow
                                : clientLog?.tickets?.[0]?.ticket_status === "Pending"
                                ? "bg-[#d32f2f]" // Red old #d32f2f
                                : clientLog?.status === "Active"
                                ? "bg-pink-500" // Greenish
                                : clientLog?.status === "Resolved"
                                ? "bg-[#7F56D9]" // Orange
                                : ""
    }`}
    onClick={() => {
      setClientProductId(clientLog.client_product_id);
      setClientLogId(clientLog.id);
    }}
  > 
    <div className="flex flex-col items-center justify-between gap-2">
      {/* Centered QR ID block */}
      <div className="flex flex-col items-center justify-center gap-1 text-center w-full">
        <p className="text-sm font-semibold">QR ID:</p>
        <p className="text-3xl font-semibold">#{clientLog?.id}</p>
      </div>
    </div>
  </div>
))}



        </div>
      </div>






     
    ) : (
      <div className="mb-4 rounded-lg p-4 shadow-md bg-[#e2fffe] ">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">New Call Logs</h3>
        </div>

        <div className="max-h-[880px] touch-auto space-y-4 overflow-auto">
          {clientLogs?.map((clientLog, index) => (
            <div
              key={index}
              className={`relative cursor-pointer rounded-lg px-8 py-3 text-white ${
               clientLog?.tickets?.[0]?.ticket_status === "New"
                                ? "bg-[#006aff]" // Blue
                                : clientLog?.tickets?.[0]?.ticket_status === "Closed"
                                ? "bg-[#54c104]" // Green
                                : clientLog?.tickets?.[0]?.ticket_status === "Ongoing"
                                ? "bg-[#fa8e40]" // Yellow
                                : clientLog?.tickets?.[0]?.ticket_status === "Pending"
                                ? "bg-[#d32f2f]" // Red old #d32f2f
                                : clientLog?.status === "Active"
                                ? "bg-pink-500" // Greenish
                                : clientLog?.status === "Resolved"
                                ? "bg-[#7F56D9]" // Orange
                                : ""
              }`}
              onClick={() => {
                setClientProductId(clientLog.client_product_id);
                setClientLogId(clientLog.id);
              }}
            >
              {
  (clientLog.status === "Ticket_Raised" || clientLog.status === "Resolved") && (
   <div className="absolute top-1 left-4 bottom-3 ">
  <CgFlagAlt className="text-white text-2xl bg-red-500 p-1 rounded hover:scale-110 transition-transform duration-200" />


</div>
  )
}

             

              <div className="flex flex-col items-start justify-between gap-2  mt-3">
                <div className="flex w-full flex-row items-center justify-between">
                  <p className="text-xl font-semibold">
                    {clientLog?.client?.client_name}
                  </p>
                   
                </div>

                <div className="flex w-full flex-row items-start justify-between">
                  <div className="flex flex-col items-start gap-1">

                    <p className="text-sm font-semibold">Status: {  clientLog?.tickets?.[0]?.ticket_status || clientLog?.status} </p>
                    {/* ***************************** old ************************************** */}
                    {/* <p
                      className={`px-1 text-sm font-semibold ${
                        clientLog?.tickets?.[0]?.ticket_status === 'New Ticket'
                          ? 'text-[#006aff]'
                          : clientLog?.tickets?.[0]?.ticket_status === 'Closed Tickets'
                          ? 'text-[#54c104]'
                          : clientLog?.tickets?.[0]?.ticket_status === 'Ongoing'
                          ? 'text-[#fa8e40]'
                          : clientLog?.tickets?.[0]?.ticket_status === 'Pending'
                          ? 'text-[#d32f2f]'
                          : clientLog?.status === 'Active'
                          ? 'text-[#12b76a]'
                          : clientLog?.status === 'Resolved'
                          ? 'text-[#fb6514]'
                          : ''
                      }`}
                    >
                      {clientLog?.tickets?.[0]?.ticket_status &&
                        `Ticket Id : ${clientLog?.tickets?.[0]?.id}`}
                    </p> */}
                    {/* **************************** new *********************************************** */}
                     {clientLog?.status !== "Resolved" && clientLog?.status !== "Active" && (
    <p
      className={`text-sm font-semibold ${
        clientLog?.tickets?.[0]?.ticket_status === "New"
          ? "text-[#006aff]" // Blue
          : clientLog?.tickets?.[0]?.ticket_status === "Closed"
          ? "text-[#54c104]" // Green
          : clientLog?.tickets?.[0]?.ticket_status === "Ongoing"
          ? "text-[#fa8e40]" // Yellow
          : clientLog?.tickets?.[0]?.ticket_status === "Pending"
          ? "text-[#d32f2f]" // Red
          : ""
      }`}
    >
      Ticket status: {clientLog?.tickets?.[0]?.ticket_status}
    </p>
  )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <p className="text-sm font-semibold">QR ID:</p>
                    <p className="text-3xl font-semibold">#{clientLog?.id}</p>
                  </div>
                </div>

 {
  clientLog.status !== "Ticket_Raised" && clientLog.status !== "Resolved" && (
    <div className="flex">
      <button
        className="ml-auto rounded-md bg-green-300 px-4 py-2 font-semibold text-white hover:bg-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        onClick={(e) => {
          e.stopPropagation();
          handlePickBtnClick(clientLog?.id);
        }}
      >
        Pick
      </button>
    </div>
  )
}
          
              </div>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
</div>





            {isCallLogOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
                    >
                        <button
                            onClick={() => {
                                setIsCallLogOpen(false);
                                setCallSupportId(null);
                                setClientLogId(null);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Add Call Log</h2>
                        <AddCallLog
                            callSupportId={callSupportId}
                            clientLogId={clientLogId}
                            isOpen={isCallLogOpen}
                            setIsOpen={setIsCallLogOpen}
                            setCallSupportId={setCallSupportId}
                            setClientLogId={setClientLogId}
                        />
                    </motion.div>
                </div>
            )}
        </>
    );
};
