import React, { useState, useRef, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import unpaid from "../../../assets/unpaid.png";
import { Link, useNavigate } from "react-router-dom";
import { motion,AnimatePresence } from "framer-motion";
import paid from "../../../assets/paid.png";
import EditServiceDate from "./EditServiceDate";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { IoIosArrowDropdown } from "react-icons/io";
import technicianImage from "../../../assets/technician.jpg"
import machineRepairIcon from "../../../assets/machine Repair.png"
function formatDate(dateString) {
   if(dateString==null || dateString =="" ){
    return "-";
  }
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
}

function formatTime(dateString) {
    if(dateString==null || dateString==""){
    return "-";
  }
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}
const NewOrangeTicket = ({ ticket,setFetchAgain }) => {
    const [isExpanded, setIsExpanded] = useState(false);
     const [isOpen, setIsOpen] = useState(false);
    const detailsRef = useRef(null);
    const navigate = useNavigate();
 const [openEditServiceDateModal,setOpenEditServiceDateModal]=useState(false)
    const [showDetails, setShowDetails] = useState(false);
      const [ticketId,setTicketId]=useState("");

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
    
    
        const lastAssigned = ticket?.assign_ticket?.[ticket.assign_ticket.length - 1];
    return (
        <>
    <div ref={detailsRef} className="relative w-full shadow-2xl border-[1px] border-gray-200 rounded-lg"
>
            <div className="flex min-h-[150px] w-full min-w-full flex-row rounded-lg bg-white">
            {ticket?.visit_type_id == 1 ?
                    <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#FF850C] text-xs text-white">
                        <span className="flex min-w-[200px] rotate-90 items-center justify-center text-lg font-bold">CHARGEABLE</span>
                    </div>
                    : <>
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
                }

               <div className="flex-start relative my-7 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 border-r-2 border-gray-300 px-6">
                                 <div className="flex justify-between w-full">
                                     <h3 className="text-xl font-bold text-gray-800">#{ticket?.id}</h3>
                                     <div className="flex items-center gap-2 mr-2">
                                     {lastAssigned?.priority && (
  <button
    className={`flex rounded-md border-2 p-0.5 text-sm font-bold text-white ${
      lastAssigned.priority === "High"
        ? "bg-[#F04438] border-[#F04438]"
        : lastAssigned.priority === "Medium"
        ? "bg-[#f79009] border-[#f79009]"
        : lastAssigned.priority === "Low"
        ? "bg-[#12B76A] border-[#12B76A]"
        : "bg-gray-300 border-gray-300 text-black"
    }`}
  >
    {lastAssigned.priority}
  </button>
)}
                                         <span className="text-lg text-green-500">
                                             <FaCheckCircle size={25} />
                                         </span>
                                     </div>
                                     <div
  className="inline-flex items-center bg-lime-500 text-white font-bold px-4 "
  style={{
    clipPath: 'polygon(0% 50%, 10px 0%, 100% 0%, 100% 100%, 10px 100%)'
  }}
>
  <span className="mr-2 h-2 w-2 bg-white rounded-full shadow-sm" />
                          
                         {ticket?.ticket_type_id === 1 ? (
  <span>Issue</span>
) : ticket?.ticket_type_id === 2 ? (
  <span>Service</span>
) : null}
</div>
                                      
                                 </div>
                                 <h4 className="flex items-center text-lg font-bold text-gray-900">
  {ticket?.issue.issue_title?.length > 35
    ? ticket.issue.issue_title.slice(0, 35) + '...'
    : ticket?.issue.issue_title}
</h4>
                    <p className="text-sm text-gray-500"> {ticket?.issue.issue_description?.length > 35
    ? ticket.issue.issue_description.slice(0, 180) + '...'
    : ticket?.issue.issue_description}</p>


<p className="text-sm text-black font-bold">
        Client issue : <span className="text-sm text-gray-500">
            {ticket?.issue_description?.length >30
            ?ticket?.issue_description.slice(0,30) + '...'
        
        :ticket?.issue_description}
        </span>
    </p>
                             </div>
                <div className="flex-start my-7 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 px-6">
                  
                  
                {ticket?.service_subtype?.sub_service_name == 'chargeable' ?

                    <div className="flex w-full items-center justify-between">
                        <h3 className="text-2xl font-bold text-gray-800">{ticket?.client.client_name}</h3>
                        {ticket?.service_subtype?.sub_service_name == 'Chargeable' &&
                            <img
                            src={unpaid}
                            className="rounded-lg"
                        />}
                    </div>

:

<div className="flex w-full items-center justify-between">
<h3 className="text-2xl font-bold text-gray-800">{ticket?.client.client_name}</h3>

</div>
}
                    <p className="text-sm font-medium text-gray-700">
                        Department: <span className="font-bold text-black">{ticket?.department?.department_name}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC: <span className="font-bold text-black">{ticket?.client.poc_name}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC Contact No: <span className="font-bold text-black">{ticket?.client.poc_mobile_number}</span>
                    </p>
        
                           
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
                            {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Accepted" && <p className="text-sm font-medium text-gray-700">
                            Technician Name: <span className="font-bold text-black">{ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician?.full_name}</span>
                        </p>}
                        {/* <p className="text-sm font-medium text-gray-700">
  Service Date:
  <span className="font-bold text-black">
    {
      ticket?.assign_ticket?.[ticket.assign_ticket?.length - 1]?.technician_service_date.split('-').reverse().join("-") || "N/A"
    }
  </span>
</p> */}

 {/************************** * techcial Assign Date is here  ****************************************/}
                        {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.created_at && (
        <p className="text-sm font-medium text-gray-700">Assign date: <span className="font-bold text-black">{ formatDate (ticket?.assign_ticket[ticket?.assign_ticket?.length-1]?.created_at)} ||  </span> </p>

                                       )}

    {/************************** * techcial Assign Date ends here  ****************************************/}




                        {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.ticket_accept_date && <p className="text-sm font-medium text-gray-700">
                            Accept Date: <span className="font-bold text-black">{ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.ticket_accept_date.split(" ")[0]?.split("-")?.reverse()?.join("-")}</span>
                        </p>}





                         {/************************** * techcial Service Date starts  here  ****************************************/}
                              {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1] && ticket?.service_request_date &&(
                             
                             <div className="flex items-center text-sm font-medium text-gray-700">
                             <span className="mr-0">
                               Service Date:
                               <span className="font-bold text-black ml-1">
                                 {ticket?.service_request_date
                             
                                   ?.split('-')
                                   .reverse()
                                   .join('-')  ||  ticket?.assign_ticket[ticket?.assign_ticket?.length - 1].technician_service_date}
                               </span>
                             </span>
                             <button
                               onClick={() => setOpenEditServiceDateModal(!openEditServiceDateModal)}
                               className="flex items-center  text-primary rounded-md px-3 py-1.5 hover:bg-primary-dark transition text-sm cursor-pointer"
                             >
                               <PencilSquareIcon className="h-4 w-4 mr-2" />
                               <span>Edit</span>
                             </button>
                             
                             
                             
                             </div>)
                               
                                         } 
                                         {/********************************** this is the view more btn to check the history ************************************************** */}
                                                                                                           <button
                                                                                 onClick={() => setIsOpen(!isOpen)}
                                                                                 className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                                                                               >
                                                                                 Dropdown
                                                                                 <IoIosArrowDropdown
                                                                                   className={`ml-2 h-5 w-5 transform transition-transform duration-200 ${
                                                                                     isOpen ? "rotate-180" : "rotate-0"
                                                                                   }`}
                                                                                 />
                                                                               </button>
                                                                                {/********************************** this is the view more btn to check the history ************************************************** */}

        {/************************** * techcial Service Date ends here  ****************************************/}

                </div>






                <div className="flex-start flex w-[25%] max-w-[25%] flex-col justify-start gap-1 rounded-r-lg bg-[#fa8e40] py-7">
                    <div className="border-b-2 px-6">
                        <div className="text-sm mb-1 flex flex-col items-start gap-1">
                            <h3 className="text-sm font-medium text-white">Created at {formatDate(ticket?.created_at)}</h3>
                            <h3 className="text-sm font-medium text-white">{formatTime(ticket?.created_at)}</h3>
                        </div>
                    </div>
                    <div className="mt-1 flex flex-col items-start gap-1 px-6 text-white">
                        <p className="text-sm font-medium">Ticket Status: {ticket?.ticket_status}</p>
                        <p className="text-sm font-medium">
                        AMC Status: <span>{ticket?.amc_status==="N/A"?"-":ticket?.amc_status}</span>
                        </p>
                        <p className="text-sm font-medium">
                            Service Type: <span>{ticket?.service_subtype?.sub_service_name}</span>
                        </p>
                        <p className="text-sm font-medium">
                            Raised By: <span>{ticket?.raised_by}</span>
                        </p>



                        <Link
                            to={`/viewticket/${ticket?.id}`}
                            state={{ ticket }}
                            className="inline-block text-sm font-medium text-white underline underline-offset-2 hover:underline"
                        >
                            View Details
                        </Link>
                    </div>
                      {/* this is for machine repair */}
                                        {
                                          ticket?.resolution_type==1 &&(
                      <div className="relative w-full h-full  ">
                      <div className="absolute bottom-0 right-1 flex items-center">
                        
                        {/* Icon */}
                        <div className="bg-[#E0D4F5] p-2 rounded-full flex items-center justify-center">
                          <img src={machineRepairIcon} alt="Machine Repair Icon" className="w-8 h-8 object-contain" />
                        </div>
                    
                        {/* Text capsule - connected with flat left edge */}
                        <div className="bg-[#F5F5F5] px-3 py-1 rounded-r-full shadow-sm border border-gray-300 -ml-2">
                          <span className="text-sm  text-[#993EB2]  font-medium ">Machine Repair</span>
                        </div>
                    
                      </div>
                    </div>
                    
                                          )
                                        }
                </div>
            </div>
            <EditServiceDate
              isOpen={openEditServiceDateModal}
              setIsOpen={setOpenEditServiceDateModal}
              ticketId={ticketId}
              setFetchAgain={setFetchAgain}
            />
        </div>
          <AnimatePresence>
                             {isOpen && (
                              <div className="w-full flex flex-col items-center mt-4">
                                <motion.div 
                                 initial={{ opacity: 0, x: -100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.35, ease: "easeOut" }}
                                className="w-full max-w-5xl px-4">
                                  <div className="relative w-full p-4">
                                    {ticket.assign_ticket.length <= 0 ? (
                                      <div className="flex flex-row items-center justify-center"> <img  src={technicianImage} alt="" className="w-14 h-14" /> <p>No history available.</p> </div>
                                    ) : (
                                      <div className="w-full overflow-x-auto">
                                        <div className="flex gap-4 w-max">
                                          {ticket?.assign_ticket.map((item, index) => (
                                            <div
                                              key={index}
                                              className="min-w-[300px] max-w-[300px] bg-[#e3eeee] p-3 border border-gray-200 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 flex-shrink-0"
                                            >
                                              <div className="flex flex-col space-y-2">
                                                <p><strong>Technician:</strong> {item?.technician?.full_name}</p>
                                                <p><strong>Priority:</strong> {item?.priority}</p>
                                                <p><strong>Rejected:</strong> {item?.rejected_reason}</p>
                                                <p><strong>Service Date:</strong> {formatDate(item?.technician_service_date)}</p>
                                                <p><strong>Accept Date:</strong> {formatDate(item?.ticket_accept_date)}</p>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              </div>
                               
                             )}
                             
                
                        </AnimatePresence>
        </>

  )
}

export default NewOrangeTicket
