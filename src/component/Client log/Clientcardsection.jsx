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

            
            <div className="relative mb-4 rounded-lg bg-white p-2 shadow-md  ">
                 <button
                        className=" absolute -right-2 -top-2  btn-ghost size-6 p-1 bg-primary rounded-full
                         text-white hover:text-primary w-8 h-8 mb-5 3xl:hidden  "
                        onClick={() => setCollapsed(!collapsed)}
                    >
                        {/* <ChevronsLeft className={collapsed && "rotate-180"}  /> */}
                        <ChevronsLeft className={`${collapsed ? "rotate-180" : ""} `} />

                    </button>
                <div className="mb-4 mt-7 flex items-center justify-between">
            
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
                                : ""
                            } relative rounded-lg px-8 py-3 text-white cursor-pointer`}
                            onClick={() => {
                                setClientProductId(clientLog.client_product_id);
                                setCallLogId(clientLog.id);
                                setCallLogStatus(clientLog?.status);
                                setClientId(clientLog.client_id);
                            }}
                        > 
                         

                          
                             <div className="flex flex-col items-start justify-between gap-2 ">
  <div className="flex flex-col items-center justify-center gap-1  self-center">
    <p className="text-sm font-semibold">QR ID:</p>
    <p className="text-3xl font-semibold">#{clientLog?.id}</p>
  </div>

                                      
                                
                                

                                <div className="flex w-full flex-row items-start justify-between">
                                    <div className="flex flex-col items-start justify-start gap-1">
                           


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
                            <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white shadow-sm ring-1 ring-white/30 backdrop-blur-sm">
                              <FiPhoneCall className="text-white" />
                              {clientLog.calllog_count}
                            </div>
                          </div>

                            <div className="flex flex-col items-start justify-between gap-2 mt-5">
                                <p className="text-xl font-semibold">{clientLog?.client?.client_name}</p>

                                <div className="flex w-full flex-row items-start justify-between">
                                    <div className="flex flex-col items-start justify-start gap-1">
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
    className="cursor-pointer text-sm font-semibold px-1 bg-grey"
  >
    {clientLog?.tickets?.[0]?.id && `Ticket Id : ${clientLog?.tickets?.[0]?.id}`}
  </Link>
</div>



                                    </div>
                                    <div className="flex flex-col items-end justify-end gap-1">
                                        <p className="text-sm font-semibold">QR ID:</p>
                                        <p className="text-3xl font-semibold">#{clientLog?.id}</p>
                                    </div>
                                </div>
                                {clientLog?.call_support?.call_support_name && (
                                    <Popover className="relative">
                                        <Popover.Button className="text-md  px-2 font-semibold focus:outline-none">
                                            <span
className={` text-white max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap`}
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
                                            <Popover.Panel className="absolute left-1/2 mt-2 w-max -translate-x-1/2 transform rounded bg-gray-800 px-3 py-1 text-sm text-white shadow-lg">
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
