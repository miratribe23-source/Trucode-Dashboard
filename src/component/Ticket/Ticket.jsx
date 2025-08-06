
import React, { useEffect, useRef, useState } from "react";
import "../../RotatingPlaceholder.css"
import Blueticket from "./ticketstaus/Blueticket";
import Yellowticket from "./ticketstaus/Yellowticket";
import Redticket from "./ticketstaus/Redticket";
import NewBlueTicket from "./ticketstaus/NewBlueTicket";
import NewRedTicket from "./ticketstaus/NewRedTicket";
import NewYellowTicket from "./ticketstaus/NewYellowTicket";
import { getAllClientWiseTickets
  
  , getAllTechnicianWiseTicket, getAllTickets, 
  rejectTicketAPI} from "../../api_services/ticketService";
import { useDispatch, useSelector } from "react-redux";
import { setTicket } from "../../store/ticket/ticket";
import TicketFilter from "./TicketFilter";
import Pagination from "../UiComponents/Pagination";
import TechnicianSkeleton from "../Technician/Loaders/TechnicianSkeleton";
import { IoMdAdd } from "react-icons/io";
import { Link, useSearchParams } from "react-router-dom";
import { getAllCounts, getdashboardfilter } from "../../api_services/dashboardServices";
import NewGreenTicket from "./ticketstaus/NewGreenTicket";
import NewOrangeTicket from "./ticketstaus/NewOrangeTicket";
import NoDataFound from "../UiComponents/NoDataFound"
import { current } from "@reduxjs/toolkit";
import {  setTicketStatus } from "../../store/ticketSlice/ticketFilterSlice";
import MachineRepairTicket from "./ticketstaus/MachineRepairTicket";
import UnresolvableTicket from "./ticketstaus/UnresolvableTicket";
import { Controls } from "reactflow";
import RejectedTicket from "./ticketstaus/RejectedTicket";


const Ticket = () => {
  const dispatch = useDispatch();
  const Ticketdata = useSelector((state) => state.ticket.data); 
  const ticketfilter = useSelector((state) => state.ticketFilter);
  const [fetchingData, setFetchingData] = useState(false);
  const [ticketCount, setTicketCount] = useState();
  const [fetchAgain,setFetchAgain]=useState(false);
  const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;
  const[customEntry,setCustomEntry]=useState(null);
  const [fetchTickets,setFetchTickets]=useState(false);
  const [countData,setCountData]=useState();
  const[resolutionType,setResolutionType] = useState(false)
  // following are for the search style 
   const placeholders = ["Search Client", "Search  # Ticket Number"];
  const [currentIndex, setCurrentIndex] = useState(0);
   const [animating, setAnimating] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeMe,setActiveMe]=useState("")
  const [inputValue, setInputValue] = useState("");
  const divRef = useRef(null);
  
  const [searchParams] = useSearchParams();
  const selectedDate = searchParams.get("date");
let params={}

  const fetchAllTickets = async () => {
    setFetchingData(true);
    try {

       if (inputValue) {
      params.search = inputValue;
    }
      else if (resolutionType) {
      params.resolution_type = 1;
    }
  // Apply other filters only if no search/resolution override
    if (!inputValue && !resolutionType) {
      if (ticketfilter.ticket_status) {
        params.ticket_status = ticketfilter.ticket_status;
      }

      if (selectedDate) {
        params.service_request_date = selectedDate;
      }

      if (ticketfilter.year) {
        params.year = ticketfilter.year;
      }

      if (ticketfilter.priority) {
        params.priority = ticketfilter.priority;
      }

      if (ticketfilter.amc_status) {
        params.amc_status = ticketfilter.amc_status;
      }
    }

    // Always allow these two to be applied
    if (ticketfilter.client_id) {
      params.client_id = ticketfilter.client_id.id;
    }

    if (ticketfilter.technician_id) {
      params.technician_id = ticketfilter.technician_id.id;
    } 

      const response = await getAllTickets(params);

      if (response.status === 200) {
        dispatch(setTicket({ data: response?.data?.data }));
        // setLastPage(response.data.last_page)
        setPageInfo({
    currentPage: response.data.current_page,
    totalPages: response.data.last_page,
  });
        
      } else {
        // console.error("Unexpected response status:", response.status);
      }
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setFetchingData(false);
    }
  };
if(pageInfo.currentPage){
  params.page=pageInfo.currentPage;
}
if(customEntry){
  params.custom_entry=customEntry
}

  const fetchHomeCount = async () => {
    try {
      const response = await getAllCounts();

      if (response.status === 200) {
        setTicketCount(response.data.data);
      } else {
      }
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
    }
  };

  // console.log("ticetFilters",ticketfilter)
  const fetchFilteredTickets = async () => {
    try {
      const params = {};
  
      const {
        ticket_status,
        
        year,
        priority,
        amc_status,
        service_type_id,
        client_id,
        technician_id,
      } = ticketfilter;
  
      if (ticket_status) params.ticket_status = ticket_status;
      if (year) params.year = year;
      if (priority) params.priority = priority;
      if (amc_status) params.amc_status = amc_status;
      if (service_type_id) params.service_type_id = service_type_id;
      if (client_id) params.client_id = client_id;
      if (technician_id) params.technician_id = technician_id;
  
      const response = await getdashboardfilter(params);
  
      if (response?.data) {
      }
    } catch (error) {
      console.error("Error while fetching filtered tickets:", error);
    }
  };
   const fetchAllCount = async () => {
          try {
            const response = await getAllCounts();
            setCountData(response.data);
          } catch (error) {
            console.error("Error fetching data:", error);
          }
        };



  
        
        
  useEffect(() => {

    fetchFilteredTickets();
    fetchHomeCount();
    fetchAllTickets()
  }, [ticketfilter,fetchAgain,selectedDate, pageInfo.currentPage, customEntry,fetchTickets,resolutionType,inputValue]);
  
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
}, [fetchAgain]);

useEffect(() => {
    // Request permission for notifications
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    // Initialize Pusher
    const pusher = new Pusher("eca8cff43226be7b7255", {
      cluster: "ap2",
      encrypted: true,
    });

    // Subscribe to the 'chat' channel
    const channel = pusher.subscribe("client_log");

    // Listen for 'new-message' event
    channel.bind("clientlog.update", (data) => {
      setFetchTickets((prev)=>!prev)
 
    });

    // Cleanup
    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);
  // fetching all counts 
  
useEffect(()=>{
fetchAllCount();
},[fetchAgain]);

  useEffect(() => {
    if (inputValue.trim() !== "") return; // Don't animate when user types

    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % placeholders.length);
        setAnimating(false);
      }, 600);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex, inputValue]);


    const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };


const handleSmallFilter=(ticketStatus)=>{
  if(resolutionType===true){
    setResolutionType(false);
  }
  
 
  setActiveMe(ticketStatus);
 
dispatch(setTicketStatus(ticketStatus));
}
const handleSmallFilterForRepair=()=>{
      setResolutionType(prev=>!prev);     
}

  return (
 
    <div className="flex flex-col mt-4 w-full bg-white rounded-md shadow-2xl">
      <TicketFilter />
      <hr className="mx-2" />

    <div className="flex flex-col gap-y-4 items-center px-4 py-6 w-full sm:flex-row sm:justify-between sm:gap-x-6">
    <div className="flex flex-col gap-2 items-start w-full sm:flex-row sm:items-center sm:gap-4 sm:w-auto">
    <h2 className={`text-sm font-medium   rounded-md   px-2 py-2 cursor-pointer ${activeMe=="New"? "bg-blue-500 text-gray-700": "bg-blue-100 text-primary"}`} onClick={(e)=>handleSmallFilter("New")}>New : {countData?.new_ticket_count}</h2>

  <h2 className={`text-sm font-medium  rounded-md  px-2 py-2 cursor-pointer ${activeMe==="Pending"? "bg-red-500 text-primary-700":"bg-red-100 text-red-500" }`}
  onClick={(e)=>handleSmallFilter("Pending")}
  
  >Pending : {countData?.pending_ticket_count}</h2>

  <h2 className={`text-sm font-medium  rounded-md  px-2 py-2 cursor-pointer ${activeMe=="Ongoing"?"bg-yellow-500 text-gray-700":"bg-yellow-100 text-yellow-500"}`}
  onClick={(e)=>handleSmallFilter("Ongoing")}>On-going : {countData?.ongoing_ticket_count}</h2>

  <h2 className={`text-sm font-medium  rounded-md  px-2 py-2 cursor-pointer ${activeMe=="Closed"?"bg-green-500 text-gray-700":" bg-green-100 text-green-500"}`}
  onClick={(e)=>handleSmallFilter("Closed")}
  
  >Completed : {countData?.closed_ticket_count}</h2>

  <h2 className={`text-sm font-medium  rounded-md  px-2 py-2 cursor-pointer ${activeMe=="Rejected"?"bg-[#474646] text-white":" bg-[#7c7c7c] text-white"}`}
  onClick={(e)=>handleSmallFilter("Rejected")}> Rejected: {countData?.rejected_ticket_count}</h2>

  <h2 className={`text-sm font-medium  rounded-md  px-2 py-2 cursor-pointer ${activeMe=="Unresolvable"?"bg-[#8ea6c7] text-gray-700":"bg-[#c5d0df] text-[#6581a8]"}`}
  onClick={(e)=>handleSmallFilter("Unresolvable")}>Unresolvable : {countData?.unresolvable_ticket_count}</h2>



  {/* this is for machine repair count */}
  
<h2
  className={`text-sm font-medium rounded-md px-2 py-2 cursor-pointer
    ${resolutionType ===true
      ? "bg-[#993EB2] text-gray-700"  // Active filter look
      : "bg-[#C88FD9] text-[#993EB2]" // Default look
    }`}
  onClick={handleSmallFilterForRepair}
>
  Repair : {countData?.machineRepairTicketCount}
</h2>


  {/*  *************  this is for the search bar  */}

     <div className="relative w-full sm:w-80 md:w-96 lg:w-[300px]">
      {/* Real input */}
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        className="p-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {/* Animated placeholder */}
      {inputValue.trim() === "" && (
        <div className="flex overflow-hidden absolute top-0 left-0 items-center px-2 w-full h-full pointer-events-none">
          <span
            key={currentIndex}
            className={`text-sm text-gray-400 animate-placeholder ${animating ? "out" : "in"}`}
          >
            {placeholders[currentIndex]}
          </span>
        </div>
      )}
    </div>




  </div>

        <div className="flex flex-col gap-2 items-center w-full sm:w-auto sm:flex-row sm:gap-4">
            {/* Dropdown for selecting records */}
            <select className="p-2 w-full text-sm rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto"
            onChange={(e) =>
     setCustomEntry(Number(e.target.value))
  }
            >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="30">30</option>
            </select>

            {/* Export Button */}
            {/* <button className="flex gap-1 items-center px-4 py-2 w-full text-sm text-gray-500 bg-gray-200 rounded-md transition-all hover:shadow-xl sm:w-auto">
                <span className="font-bold">
                    <BiExport size={15} />
                </span>
                Export
            </button> */}

            {/* Add Technician Button */}
            <Link to="/createticket"
                className="flex gap-1 items-center px-4 py-2 w-full text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto"
                
            >
                <span className="font-bold">
                    <IoMdAdd size={15} />
                </span>
                Create Ticket
            </Link>
        </div>
    </div>
    <hr className="mx-2" />

    <div className="mx-2">
        <table className="w-full text-left table-auto">
           
            {!Ticketdata && fetchingData ? (
                <TechnicianSkeleton />
            ) : (
                <>
                    {Ticketdata?.length <= 0 && !fetchingData ? (
                        <NoDataFound/>
                    ) : (
                        <tbody className="flex flex-col gap-4 p-4">
                            {Ticketdata &&
                                Ticketdata?.map(
                                    (ticket, index) => {


              return (
  <>
    {ticket?.ticket_status == "Pending" ? (
      <NewRedTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Ongoing" ? (
      <NewYellowTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "New" ? (
      <NewBlueTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Closed" ? (
      <NewGreenTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Machine Replace" ? (
      <NewOrangeTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Machine Repair" ? (
      <MachineRepairTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Unresolvable" ? (
      <UnresolvableTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) : ticket?.ticket_status == "Rejected" ? (
      <RejectedTicket key={index} setFetchAgain={setFetchAgain} ticket={ticket} />
    ) :  (
      ""
    )}
  </>


                                        );
                                    },
                                )}
                        </tbody>
                    )}
                </>
            )}
        </table>
    </div>
    <div className="flex justify-end items-end w-full">
        <Pagination
            currentPage={pageInfo.currentPage}
            totalPages={pageInfo.totalPages}
             onPageChange={(page) =>
           setPageInfo((prev) => ({ ...prev, currentPage: page }))
}

        />
    </div>

</div>
  );
};

export default Ticket;
