

 
import React, { useState, useRef, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import unpaid from "../../assets/unpaid.png";

import { Link, useNavigate } from "react-router-dom";
import { motion ,AnimatePresence} from "framer-motion";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
// import EditServiceDate from "./EditServiceDate";
import EditServiceDate from "../Ticket/ticketstaus/EditServiceDate";
import { IoIosArrowDropdown } from "react-icons/io";
import machineRepairIcon from "../../assets/machine Repair.png"
import { Controls } from "reactflow";
function formatDate(dateString) {
   if(dateString==null || dateString ===""){
    return "-";
  }
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
}
const ticket = {
    amc_status: "Annual",
    service_subtype: {
      sub_service_name: "Hardware Repair"
    },
    ticket_status: "Open",
    start_time: "2025-04-29T08:00:00Z",
    created_at: "2025-04-28T09:30:00Z",
    issue: {
      issue_title: "Printer not working",
      issue_description: "The printer is not responding to print commands."
    },
    issue_description: "Legacy support issue description",
    client: {
      amc_status: "life_time_free",
      client_name: "Acme Corp",
      poc_name: "John Doe",
      poc_mobile_number: "+1234567890"
    },
    department: {
      department_name: "IT Support"
    },
    assign_ticket: [
      {
        assigned_to: "tech_support_1",
        assigned_by: "admin_user",
        assigned_on: "2025-04-28T10:30:00Z",
        notes: "Initial assignment",
        created_at: "2025-04-28T10:30:00Z",
        technician_assign_status: "Accepted", // try changing to "Not Accepted" to test conditional logic
        ticket_accept_date: "2025-04-28 12:00:00",
        technician_service_date: "2025-04-29 09:00:00",
        rejected_reason: "",
        technician: {
          full_name: "Jane Smith"
        }
      }
    ]
  };
  

function formatTime(dateString) {
    if(dateString==null || dateString==""){
    return "-";
  }
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}
 
const SingleTicket = ({ ticket ,setFetchAgain}) => {

    const navigate = useNavigate();
        const [openEditServiceDateModal,setOpenEditServiceDateModal]=useState(false)
        const [ticketId,setTicketId]=useState("");
         const [showHistory,setShowHistory] = useState(false);
    

    const [isExpanded, setIsExpanded] = useState(false);
    const detailsRef = useRef(null);
    const [showDetails, setShowDetails] = useState(false);



    useEffect(() => {
        const handleClickOutside = (event) => {
            if (detailsRef.current && !detailsRef.current.contains(event.target)) {
                setShowDetails(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(()=>{
        setTicketId(ticket?.id)

    },[ticket])

    return (
        <div
            ref={detailsRef}
            className="relative w-full shadow-2xl border-[1px] border-gray-200 mt-5 rounded-lg"
        >
            <div className="flex min-h-[210px] w-full min-w-full flex-row rounded-lg bg-white">
                 
                    <>
                           {ticket?.client?.amc_status == 'life_time_free' ? (
                            <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#9C27B0] text-xs text-white">
                                <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold "><span>FREE</span><span>LIFETIME</span></span>
                                </div> 
                            
                         
                            
                            )
                            
                            
                            :
                            <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-white text-xs text-white">
                            <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold "></span>
                            </div> 
                            }
                    </>
            
                <div className="flex-start relative my-5 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 border-r-2 border-gray-300 px-6">
                    <div className="flex justify-between">
                        <h3 className="text-xl font-bold text-gray-800">#{ticket?.id}</h3>
                          <div
  className="inline-flex items-center bg-lime-500 text-white font-bold px-4  h-7 "
  style={{
    clipPath: 'polygon(0% 50%, 10px 0%, 100% 0%, 100% 100%, 10px 100%)'
  }}
>
  <span className="mr-2 h-2 w-2 bg-white rounded-full shadow-sm" />
                          
  <span>Preventive </span>
                          
</div>

                        
                    </div>
                    {/* <h4 className="flex items-center text-lg font-bold text-gray-900">
  {ticket?.issue.issue_title?.length > 35
    ? ticket.issue.issue_title.slice(0, 35) + '...'
    : ticket?.issue.issue_title}
</h4> */}
                    {/* <p className="text-sm text-gray-500"> {ticket?.issue.issue_description?.length > 35
    ? ticket.issue.issue_description.slice(0, 180) + '...'
    : ticket?.issue.issue_description}</p> */}



<p className="text-sm text-black font-bold">
        Client issue : <span className="text-sm text-gray-500">
            {ticket?.issue_description?.length >30
            ?ticket?.issue_description.slice(0,30) + '...'
        
        :ticket?.issue_description}
        </span>
    </p>
                </div>
                <div className="flex-start relative my-7 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 px-6">
                    <div className="flex w-full items-center justify-between">
                        <h3 className="text-2xl font-bold text-gray-800">{ticket?.client.client_name}</h3>
                        {/* {ticket?.service_subtype?.sub_service_name == 'Chargeable' &&
                            <img
                            src={unpaid}
                            className="rounded-lg"
                        />} */}
                    </div>{" "}
                    <p className="text-sm font-medium text-gray-700">
                        Department: <span className="font-bold text-black">{ticket?.department?.department_name}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC: <span className="font-bold text-black">{ticket?.client.poc_name}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC Contact No: <span className="font-bold text-black">{ticket?.client.poc_mobile_number}</span>
                    </p>
                    <>
          

                    <p className="flex flex-row gap-2 text-sm font-medium text-gray-700">
                            Technician Assigned Status:{" "}
                            {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Not Accepted" ? (
                                <span className={`rounded-md font-medium text-yellow-600`}>
                                    {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                </span>
                            ) : ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Rejected" ? (
                                <div className="flex flex-row gap-2">
                                    <span
                                        onClick={() => setShowDetails(!showDetails)}
                                        className={`cursor-pointer rounded-md font-medium text-red-600 underline hover:text-red-500`}
                                    >
                                        {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                    </span>
                                    <span
                                        onClick={() => {
                                            navigate(`/assignTechnicianToTicket/${ticket.id}`);
                                        }}
                                        className={`cursor-pointer rounded-md font-medium text-primary underline hover:scale-105`}
                                    >
                                        Re-Assign
                                    </span>
                                </div>
                            ) : ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Accepted" ? (
                                <span className={`rounded-md font-medium text-green-600`}>
                                    {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                </span>
                            ) : (
                                <span
                                    onClick={() => navigate(`/assignTechnicianToTicket/${ticket.id}`)}
                                    className={`cursor-pointer rounded-md text-sm font-medium text-primary underline hover:scale-105`}
                                >
                                    Assign
                                </span>
                            )}
                        </p>
                        {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Accepted" && (
                            <p className="text-sm font-medium text-gray-700">
                                Technician Name:{" "}
                                <span className="font-bold text-black">
                                    {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician?.full_name}
                                </span>
                            </p>
                        )}

                                                   
 {/************************** * techcial Assign Date is here  ****************************************/}
 
 {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.created_at && (
        <p className="text-sm font-medium text-gray-700">Assign date: <span className="font-bold text-black">{ formatDate (ticket?.assign_ticket[ticket?.assign_ticket?.length-1]?.created_at)}   </span> </p>

                                       )}
    {/************************** * techcial Assign Date ends here ****************************************/}

      {/************************** * techcial Accept Date starts here  ****************************************/}
      {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.ticket_accept_date && <p className="text-sm font-medium text-gray-700">
                            Accept Date: <span className="font-bold text-black">{ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.ticket_accept_date.split(" ")[0]?.split("-")?.reverse()?.join("-")}</span>
                        </p>}

                {/************************** * techcial Accept Date ends here  ****************************************/}

  {/************************** * techcial Service Date starts  here  ****************************************/}

  {  ticket?.assign_ticket[ticket?.assign_ticket?.length - 1] && ticket?.service_request_date &&(

<div className="flex items-center text-sm font-medium text-gray-700">
<span className="mr-0">
  Service Date:
  <span className="font-bold text-black ml-1">
    {ticket?.service_request_date

      ?.split('-')
      .reverse()
      .join('-') || 'N/A'}
  </span>
</span>
{
  ticket.ticket_status!="Closed" && (
    <button
  onClick={() => setOpenEditServiceDateModal(!openEditServiceDateModal)}
  className="flex items-center  text-primary rounded-md px-3 py-1.5 hover:bg-primary-dark transition text-sm cursor-pointer"
>
  <PencilSquareIcon className="h-4 w-4 mr-2" />
  <span>Edit</span>
</button>
  )

}




</div>)
  
            } 

        {/************************** * techcial Service Date ends here  ****************************************/}


                           
   
                    </>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: showDetails ? 1 : 0, y: showDetails ? 0 : -20 }}
                        transition={{ duration: 0.3 }}
                        className="text-sm absolute bottom-[-10rem] left-1 z-50 flex h-40 w-[98%] flex-col items-start justify-between rounded-md bg-white p-4 font-medium shadow-xl"
                    >
                        <p className="font-normal text-gray-700">{ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.rejected_reason}</p>
                        <p className="font-normal text-gray-700">
                            Technician Name :{" "}
                            <span className="font-medium text-black">
                                {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician?.full_name}
                            </span>
                        </p>
                    </motion.div>
                                                      {/*  */}
                     {/********************************** this is the view more btn to check the history ************************************************** */}
                                                      <button
                            onClick={() => setShowHistory(!showHistory)}
                            className="flex items-center  py-2  text-gray-700   rounded-lg  transition"
                          >
                           Technician Assign History
                            <IoIosArrowDropdown
                              className={`ml-2 h-5 w-5 text- transform transition-transform duration-200 text-black  ${
                                showHistory ? "rotate-180" : "rotate-0"
                              }`}
                            />
                          </button>
                           {/********************************** this is the view more btn to check the history ************************************************** */}
                </div>





                <div   className={`flex-start flex w-[25%] max-w-[25%] flex-col justify-start gap-1 rounded-r-lg py-5 ${
  ticket.ticket_status === "New" || ticket.ticket_status === "New Ticket"
    ? "bg-[#006aff]"
    : ticket.ticket_status === "Closed"
    ? "bg-[#54c104]"
    : ticket.ticket_status === "Pending"
    ? "bg-[#d32f2f]"
    : ticket.ticket_status === "Ongoing"
    ? "bg-[#F9B806]"
    :ticket.ticket_status==="Machine Repair"
    ?"bg-[#993EB2]"
    : "bg-gray-300" // default if none match
}`}


>
                    <div className="border-b-2 px-6">
                        <div className="text-sm mb-1 flex flex-col items-start gap-1">
                            <h3 className="text-sm font-medium text-white">Created at {formatDate(ticket?.created_at)}</h3>
                            <h3 className="text-sm font-medium text-white">{formatTime(ticket?.created_at)}</h3>
                        </div>
                    </div>
                    <div className="mt-1 flex flex-col items-start gap-1 px-6 text-white ">
                        <div className="text-sm font-medium">Ticket Status: {ticket?.ticket_status}</div>
                        <p className="text-sm font-medium">
                            Start Date: <span>{ticket?.start_time?.split(" ")[0].split("-").reverse().join("/")}</span>
                        </p>
                        <p className="text-sm font-medium">
                            Start Time: <span>{new Date(ticket?.start_time).toLocaleString("en-GB", {
                                            hour: "2-digit",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}</span>
                        </p>
                        <p className="text-sm font-medium">
                        AMC Status: <span>{ticket?.amc_status==="N/A"?"-":ticket?.amc_status}</span>
                        </p>
                        <p className="text-sm font-medium">
                            Service Type: <span>{ticket?.service_subtype?.sub_service_name}</span>
                        </p>
                        
                        {/* <Link
                            // to={`/viewticket/${ticket?.id}`} t
                        to={"#"}
                            state={{ ticket }}
                            className="inline-block text-sm font-medium text-white underline underline-offset-2 hover:underline"
                        >
                            View Details
                        </Link> */}
                    </div>
                    {/* **************this is for the ************ */}
                    <div className="w-[50%]">
                        {/* Badge for machine repair */}
                        {ticket?.resolution_type == 1 && (
                          <div className="absolute bottom-2 right-2 flex items-center pointer-events-none">
                            {/* pointer-events-none so badge won't interfere with clicks */}
                            
                            {/* Icon */}
                            <div className="bg-[#E0D4F5] p-2 rounded-full flex items-center justify-center">
                              <img
                                src={machineRepairIcon}
                                alt="Machine Repair Icon"
                                className="w-8 h-8 object-contain"
                              />
                            </div>
                      
                            {/* Text capsule - connected with flat left edge */}
                            <div className="bg-[#F5F5F5] px-3 py-1 rounded-r-full shadow-sm border border-gray-300 -ml-2">
                              <span className="text-sm text-[#993EB2] font-medium">Machine Repair</span>
                            </div>
                          </div>
                        )}
                    </div>
                </div>
            </div>
            <EditServiceDate
             isOpen={openEditServiceDateModal}
             setIsOpen={setOpenEditServiceDateModal}
             ticketId={ticketId}
             setFetchAgain={setFetchAgain}
            />
                    <AnimatePresence>
            {showHistory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden w-full flex flex-row text-black justify-center rounded-r-lg bg-white "
              >
                <div className="relative w-full max-w-[1000px] shadow-2xl border border-gray-200 rounded-lg bg-white">
                  {ticket.assign_ticket.length <= 0 ? (
                    <p className="text-center text-gray-600">No history available.</p>
                  ) : (
                    <div className="w-full  mb-2 p-2  h-[190px] overflow-x-auto flex flex-row flex-nowrap scrollbar-hide">
                      {ticket?.assign_ticket.map((item, index) => (
                        <div
                          key={index}
                          className="w-[350px] p-2 h-full   mr-4 bg-white border border-gray-200 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 flex-shrink-0 transition-transform hover:scale-105"
                        >
                          <div className="flex flex-col justify-center items-start space-y-2 cursor-pointer">
                            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                              <span className="font-semibold text-gray-900 dark:text-white">Technician:</span> {item?.technician?.full_name}
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                              <span className="font-semibold text-gray-900 dark:text-white">Priority:</span> {item?.priority}
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                              <span className="font-semibold text-gray-900 dark:text-white">Rejected Reason:</span> {item?.rejected_reason}
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                              <span className="font-semibold text-gray-900 dark:text-white">Service Date:</span> {formatDate(item?.service_request_date)}
                            </p>
                            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                              <span className="font-semibold text-gray-900 dark:text-white">Accept Date:</span> {  formatDate (item?.ticket_accept_date)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
            
   
                    </AnimatePresence>
        </div>
    );
};

export default SingleTicket;
