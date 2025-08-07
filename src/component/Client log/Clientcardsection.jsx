import React, { useEffect, useRef, useState } from "react";
import { HiDotsVertical } from "react-icons/hi";
import { Popover, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { getAllClientLogAPI, getAllClientLogWithFilterAPI } from "../../api_services/clientLogService";
import { useDispatch, useSelector } from "react-redux";
import { setCallLogData } from "../../store/callLogSlice/callLogSlice";
import Swal from "sweetalert2";
import { getClientDetailsAPI } from "../../api_services/clientServices";
import { FiPhoneCall } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { Bell, ChevronsLeft, Moon, Search, Sun } from "lucide-react";

 
export const Clientcardsection = ({ clientProductId, setClientProductId, callLogId, setCallLogId, clientId, setClientId, setCallLogStatus, setCollapsed,collapsed,fetchLog}) => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showDivIndex, setShowDivIndex] = useState(null); // Track active dropdown

     


    const divRef = useRef(null);
    const clientLogs = useSelector((state) => state.callLogs.data);
    const filters = useSelector((state) => state.callLogFilter);
    // console.log("filters ",filters)
    // Toggle dropdown for individual ticket
    const handleLog = (index) => {
        setShowDivIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    // clear all the filters if value if undefind
    const cleanFilters = (filters) => {
        // Filter out undefined or empty fields
        return Object.fromEntries(
          Object.entries(filters).filter(([key, value]) => value !== undefined && value !== "" && value !=null)
        );
      };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (divRef.current && !divRef.current.contains(event.target)) {
                setShowDivIndex(null);
            }
        };
    });

    const fetchAllClientLogs = async () => {
        try {
            const response = await getAllClientLogAPI();
            // console.log("All client log cards",response.data)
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

    const fetchClientByFilter = async () => {
        try {
            const cleanedFilters = cleanFilters(filters); // clean the filters
            const response = await getAllClientLogWithFilterAPI({cleanedFilters});
            // console.log("All client log cards",response.data)
            if (response.status == 200) {
                dispatch(setCallLogData({ data: response.data.reverse() }));
            } else {
                Swal.fire({
                    title: "Error",
                    text: "Something Went Wrong",
                    icon: "error",
                    draggable: true,
                });
            }
        } catch (err) {
            console.log(err);
        }
    };
    
    useEffect(() => {
        fetchAllClientLogs();
    }, [fetchLog]);
    
    useEffect(()=>{
        fetchClientByFilter()
    },[filters])

   
 
    return (

        // <div className="w-full lg:w-[27%] ">
        <div className={`transition-all duration-500 ease-in-out w-full ${collapsed ? "lg:w-[10%]" : "lg:w-[27%]"}`}>

            
            <div className="relative p-2 mb-4 bg-white rounded-lg shadow-md">
                 <button
                        className="absolute -top-2 -right-2 p-1 mb-5 w-8 h-8 text-white rounded-full btn-ghost size-6 bg-primary hover:text-primary 3xl:hidden"
                        onClick={() => setCollapsed(!collapsed)}
                    >
                        {/* <ChevronsLeft className={collapsed && "rotate-180"}  /> */}
                        <ChevronsLeft className={`${collapsed ? "rotate-180" : ""}`} />

                    </button>
                <div className="flex justify-between items-center mt-7 mb-4">
            
                </div>


                     {

                        collapsed ? (

 
  < div className="custom-scrollbar h-[700px] touch-auto space-y-4 overflow-auto ">
                    {clientLogs?.map((clientLog, index) => (
                        <div
                            key={index}
                            className={` ${
                              clientLog?.tickets?.[0]?.ticket_status === "New"
                                ? "bg-[#006aff]" // Blue
                                : clientLog?.tickets?.[0]?.ticket_status === "Closed"
                                ? "bg-[#54c104]" // Green
                                : clientLog?.tickets?.[0]?.ticket_status === "Ongoing"
                                ? "bg-[#fa8e40]" // Yellow
                                : clientLog?.tickets?.[0]?.ticket_status === "Pending"
                                ? "bg-[#d32f2f]" // Red old #d32f2f
                                : clientLog?.status === "Active"
                                ? "bg-[#EE46BC]" // Greenish
                                : clientLog?.status === "Resolved"
                                ? "bg-[#7F56D9]" // Orange
                                :clientLog?.tickets?.[0]?.ticket_status === "Unresolvable"
                                ? "bg-[#FF5733]" // Coral
                                :clientLog?.tickets?.[0]?.ticket_status === "Rejected"
                                ? "bg-[#6b6b6b]" // Coral
                                : ""
                            } relative rounded-lg px-8 py-3 text-white cursor-pointer`}
                            onClick={() => {
                                setClientProductId(clientLog.client_product_id);
                                setCallLogId(clientLog.id);
                                setCallLogStatus(clientLog?.status);
                                setClientId(clientLog.client_id);
                            }}
                        > 
                         

                          
                             <div className="flex flex-col gap-2 justify-between items-start">
  <div className="flex flex-col gap-1 justify-center items-center self-center">
    <p className="text-sm font-semibold">QR ID:</p>
    <p className="text-3xl font-semibold">#{clientLog?.id}</p>
  </div>

                                      
                                
                                

                                <div className="flex flex-row justify-between items-start w-full">
                                    <div className="flex flex-col gap-1 justify-start items-start">
                           


                                    </div>
                                   
                                </div>


                               
                            </div>
                        </div>
                    ))}
                        </div>






                
                    




                            
                            


                        ):
                <div className="custom-scrollbar h-[700px] touch-auto space-y-4 overflow-auto ">
                    {clientLogs?.map((clientLog, index) => (
                        <div
                            key={index}
                            className={` ${
                              clientLog?.tickets?.[0]?.ticket_status === "New"
                                ? "bg-[#006aff]" // Blue
                                : clientLog?.tickets?.[0]?.ticket_status === "Closed"
                                ? "bg-[#54c104]" // Green
                                : clientLog?.tickets?.[0]?.ticket_status === "Ongoing"
                                ? "bg-[#fa8e40]" // Yellow
                                : clientLog?.tickets?.[0]?.ticket_status === "Pending"
                                ? "bg-[#d32f2f]" // Red old #d32f2f
                                : clientLog?.status === "Active"
                                ? "bg-[#EE46BC]" // Greenish
                                : clientLog?.status === "Resolved"
                                ? "bg-[#7F56D9]" // Orange
                                :clientLog?.tickets?.[0]?.ticket_status === "Unresolvable"
                                ? "bg-[#87a8d3]" // Coral
                                :clientLog?.tickets?.[0]?.ticket_status === "Rejected"
                                ? "bg-[#6b6b6b]" // Coral

                                : ""
                            } relative rounded-lg px-8 py-3 text-white cursor-pointer`}
                            onClick={() => {
                                setClientProductId(clientLog.client_product_id);
                                setCallLogId(clientLog.id);
                                setCallLogStatus(clientLog?.status);
                                setClientId(clientLog.client_id);
                            }}
                        >
                              {/* Phone icon badge */}
                          <div className="absolute top-2 left-2 z-10">
                            <div className="flex gap-1 items-center px-3 py-1 text-xs font-semibold text-white rounded-full ring-1 shadow-sm backdrop-blur-sm bg-white/20 ring-white/30">
                              <FiPhoneCall className="text-white" />
                              {clientLog.calllog_count}
                            </div>
                          </div>

                            <div className="flex flex-col gap-2 justify-between items-start mt-5">
                                <p className="text-xl font-semibold">{clientLog?.client?.client_name}</p>

                                <div className="flex flex-row justify-between items-start w-full">
                                    <div className="flex flex-col gap-1 justify-start items-start">
                                        <p className="text-sm font-semibold">Status: {clientLog?.status==="Active"?"In progress":clientLog.status}</p>
                                      
                                    
                                      
                                      
                                        <div>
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
      Ticket status: {  clientLog?.tickets?.[0]?.ticket_status || clientLog?.status}
      {/* {clientLog?.tickets?.[0]?.ticket_status}  */}
    </p>
  )}

  <Link
    to={`/viewticket/${clientLog?.tickets?.[0]?.id}`}
    state={{ ticket: clientLog?.tickets?.[0] }}
    className="px-1 text-sm font-semibold cursor-pointer bg-grey"
  >
    {clientLog?.tickets?.[0]?.id && `Ticket Id : ${clientLog?.tickets?.[0]?.id}`}
  </Link>
</div>



                                    </div>
                                    <div className="flex flex-col gap-1 justify-end items-end">
                                        <p className="text-sm font-semibold">QR ID:</p>
                                        <p className="text-3xl font-semibold">#{clientLog?.id}</p>
                                    </div>
                                </div>
                                {clientLog?.call_support?.call_support_name && (
                                    <Popover className="relative">
                                        <Popover.Button className="px-2 font-semibold text-md focus:outline-none">
                                            <span
className={`overflow-hidden text-white whitespace-nowrap max-w-[200px] text-ellipsis`}
                                            >
                                                Picked by{""}
                                                {clientLog?.call_support?.call_support_name?.split(" ")[0].length > 6
                                                    ? clientLog.call_support.call_support_name.split(" ")[0].slice(0, 6) + "..."
                                                    : clientLog?.call_support?.call_support_name.split(" ")[0]}
                                            </span>
                                        </Popover.Button>

                                        <Transition
                                            as={Fragment}
                                            enter="transition ease-out duration-200"
                                            enterFrom="opacity-0 translate-y-2"
                                            enterTo="opacity-100 translate-y-0"
                                            leave="transition ease-in duration-150"
                                            leaveFrom="opacity-100 translate-y-0"
                                            leaveTo="opacity-0 translate-y-2"
                                        >
                                            <Popover.Panel className="absolute left-1/2 px-3 py-1 mt-2 w-max text-sm text-white bg-gray-800 rounded shadow-lg transform -translate-x-1/2">
                                                Picked by {clientLog?.call_support?.call_support_name}
                                            </Popover.Panel>
                                        </Transition>
                                    </Popover>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                     }       

            </div>
        </div>
    );
};
