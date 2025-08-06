 
import React, { useEffect, useRef, useState } from "react";
import { MdAddCall } from "react-icons/md";
import { getAllClientLogAPI, getClientLogBySupportIdAPI, getMyPickedLogBySupportIdAPI } from "../../../api_services/clientLogService";
import { useDispatch, useSelector } from "react-redux";
import { setCallLogData } from "../../../store/callLogSlice/callLogSlice";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { Bell, ChevronsLeft, Moon, Search, Sun } from "lucide-react";
import { FiPhoneCall } from "react-icons/fi";
import AddCallLog from "./forms/AddCallLog";


export const ClientsPickedCardSection = ({ clientProductId, setClientProductId, callLogId, setCallLogId,refresh,collapsedTwo,setCollapsedTwo,fetchLog }) => {
    const dispatch = useDispatch();
    const [isCallLogOpen, setIsCallLogOpen] = useState(false);
    const [callSupportId, setCallSupportId] = useState();
    const [clientLogId, setClientLogId] = useState();
    const [showDivIndex, setShowDivIndex] = useState(null); // Track active dropdown
    const divRef = useRef(null);
    // const clientLogs = useSelector((state) => state.callLogs.data);
    const [clientLogs,setClientLogs]=useState([])
    // Toggle dropdown for individual ticket
    const handleLog = (index) => {
        setShowDivIndex((prevIndex) => (prevIndex === index ? null : index));
    };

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

    const fetchAllClientLogs = async (call_support_id) => {
        try {
            const response = await getMyPickedLogBySupportIdAPI(call_support_id);
            if (response.status == 200) {
                setClientLogs(response.data.reverse())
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
  className={`relative transition-all duration-500 ease-in-out w-full ${
    collapsedTwo ? 'lg:w-[12%]' : 'lg:w-1/3'
  }`}
>  <button
    className="absolute -right-2 -top-2 btn-ghost size-6 p-1 bg-primary rounded-full
               text-white hover:text-primary w-8 h-8 mb-5 3xl:hidden"
    onClick={() => setCollapsedTwo(!collapsedTwo)}
  >
    <ChevronsLeft className={`${collapsedTwo ? 'rotate-180' : ''}`} />
  </button> 
    {collapsedTwo?(
        

 <div className="mb-4 rounded-lg  p-4 shadow-md bg-[#f3e6e8] ">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg font-semibold">My Logs</h3>
                    </div>

                    <div className="max-h-[880px] touch-auto space-y-4 overflow-auto w-[100px]">
                        {clientLogs?.map((clientLog, index) => (
                           <div
  key={index}
  className={`${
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
  } relative cursor-pointer rounded-lg px-8 py-3 text-white flex justify-center items-center text-center`}
  onClick={() => {
    setClientProductId(clientLog.client_product_id);
    setClientLogId(clientLog.id);
    setCallLogId(clientLog.id);
  }}
>
  <div className="flex flex-col items-center justify-center gap-2">
     

    <p
      className={`cursor-pointer ${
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
      } 
      
      px-1 text-sm font-semibold`}
    >
      {clientLog?.tickets?.[0]?.ticket_status &&
        `Ticket Id : ${clientLog?.tickets?.[0]?.id}`}
    </p>

    <div className="flex flex-col items-center justify-center">
      <p className="text-sm font-semibold">QR ID:</p>
      <p className="text-2xl font-semibold">#{clientLog?.id}</p>
    </div>
  </div>
</div>

                        ))}
                    </div>
                </div>



























    ):(
         <div className="mb-4 rounded-lg  p-4 shadow-md bg-[#f3e6e8] ">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg font-semibold">My Logs</h3>
                    </div>

                    <div className="max-h-[880px] touch-auto space-y-2 overflow-auto">
                        {clientLogs?.map((clientLog, index) => (
                          <div
  key={index}
  className={`${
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
  } relative cursor-pointer rounded-lg px-8 py-3 text-white`}
  onClick={() => {
    setClientProductId(clientLog.client_product_id);
    setClientLogId(clientLog.id);
    setCallLogId(clientLog.id);
  }}
>
  {/* Phone icon badge */}
  <div className="absolute top-2 left-2 z-10">
    <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white shadow-sm ring-1 ring-white/30 backdrop-blur-sm">
      <FiPhoneCall className="text-white" />
      {clientLog.calllog_count}
    </div>
  </div>

  <div className="pl-14 pt-6 flex flex-col gap-3">
    {/* Client name + Add call button row */}
    <div className="flex justify-between items-center">
      {/* Client name with ellipsis and tooltip */}
      <p
        className="max-w-[70%] text-xl font-semibold truncate cursor-default"
        title={clientLog?.client?.client_name}
      >
        {clientLog?.client?.client_name}
      </p>

      {/* MdAddCall button */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setIsCallLogOpen(true);
          setClientLogId(clientLog.id);
        }}
        className="cursor-pointer p-1 rounded hover:bg-white/20 transition"
        title="Add Call Log"
      >
        <MdAddCall size={24} />
      </div>
    </div>

    {/* Status and Ticket Id row */}
    <div className="flex justify-between items-center">
      <div>
        <p className="text-sm font-semibold">
          Status:{" "}
          <span className="inline-block px-2 py-1 rounded-full text-sm font-medium">
            {clientLog?.status === "Ticket_Raised"
              ? "Ticket Raised"
              : clientLog?.status}
          </span>
        </p>
        <p
          className={`cursor-pointer"
           px-1 text-sm font-semibold`}
        >
          {clientLog?.tickets?.[0]?.ticket_status &&
            `Ticket Id : ${clientLog?.tickets?.[0]?.id}`}
        </p>
      </div>

      {/* QR ID label left and value right */}
      <div className="flex flex-col items-end justify-end text-right">
        <p className="text-sm font-semibold">QR ID:</p>
        <p className="text-2xl font-semibold">#{clientLog?.id}</p>
      </div>
    </div>
  </div>
</div>


                        ))}
                    </div>
                </div>



    )}
               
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
                                // setClientLogId(null);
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
                        />
                    </motion.div>
                </div>
            )}
        </>
    );
};
