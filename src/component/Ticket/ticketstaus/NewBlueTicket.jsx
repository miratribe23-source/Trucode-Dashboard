import React, { useState, useRef, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion,AnimatePresence } from "framer-motion";
import unpaid from "../../../assets/unpaid.png";
import { Link, useNavigate } from "react-router-dom";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { format } from "prettier";
import EditServiceDate from "./EditServiceDate";
import { IoIosArrowDropdown } from "react-icons/io";
import technicianImage from "../../../assets/technician.jpg"
import machineRepairIcon from "../../../assets/machine Repair.png"
import { rejectTicketAPI } from "../../../api_services/ticketService";
import Swal from "sweetalert2";

function formatTime(dateString) {
  if(dateString==null || dateString==""){
    return "-"
  }
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
}
const NewBlueTicket = ({ ticket,setFetchAgain }) => {
    const navigate = useNavigate();
    const [isExpanded, setIsExpanded] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
        const [openEditServiceDateModal,setOpenEditServiceDateModal]=useState(false)
        const [isOpen, setIsOpen] = useState(false);
         const [ticketId,setTicketId]=useState("");
    
    const detailsRef = useRef(null);

    function formatDate(dateString) {
        if(dateString==null || dateString==""){
    return "-"
  }
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
        const year = date.getFullYear();
      
        return `${day}-${month}-${year}`;
      }
      const handleReject = async (id) => {
        setTicketId(id);
        console.log("Ticket ID" ,ticketId);
        
      

      };

function getCityNameFromAddress(address){

  const splitAddress=address.split(" ");
  if(splitAddress.length === 1){
    return address;
  }
  let  cityName=splitAddress[splitAddress.length-1];
  if(cityName===""|| cityName==="Maharashtra"|| "maharashtra"){
    cityName=splitAddress[splitAddress.length-2]
}
return cityName

}

const handleRejectTicket = async (id) => {
  // Show confirmation dialog
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "Do you really want to reject this ticket?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, reject it!",
    cancelButtonText: "No, cancel",
  });

  if (result.isConfirmed) {
    try {
      const response = await rejectTicketAPI(id);
      console.log("response--->", response);

      // Axios: use response.status, fetch: may need response.ok or similar
      if (response.status === 200) {

        setFetchAgain(prev=>!prev);
        Swal.fire({
          title: "Success",
          text: "Ticket Rejected Successfully",
          icon: "success",
          showConfirmButton: false,
          reloadPage: true,
          timer: 1500,
        });
        navigate("/ticket");
      } else {
        Swal.fire({
          title: "Error",
          text: "Ticket Rejected Failed",
          icon: "error",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.log("Error rejecting ticket:", error);
      Swal.fire({
        title: "Error",
        text: "Error occurred while rejecting the ticket",
        icon: "error",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  }
  // If canceled, do nothing
};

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
        <div className="w-full" >  
        <div
            ref={detailsRef}
            className="relative w-full rounded-lg border-[1px] border-gray-200 shadow-2xl "
        >
            <div className="flex min-h-[150px] w-full min-w-full flex-row rounded-lg bg-white">
            {ticket?.visit_type_id === 1 ? (
  // Chargeable
  <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#FF850C] text-xs text-white">
    <span className="flex min-w-[200px] rotate-90 items-center justify-center text-lg font-bold">
      CHARGEABLE
    </span>
  </div>
) : ticket?.client?.amc_status === 'life_time_free' ? (
  // Free Lifetime
  <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#9C27B0] text-xs text-white">
    <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold">
      <span>FREE</span>
      <span>LIFETIME</span>
    </span>
  </div>
) : ticket?.visit_type_id === 2 ? (
  // AMC
  <div className="flex justify-center items-center w-8 text-xs text-white bg-white rounded-r-lg rotate-180">
    <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold">
      AMC
    </span>
  </div>
) : null}


                <div className="flex-start relative my-7 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 border-r-2 border-gray-300 px-6  ">
                    <div className="flex justify-between w-full">
                        <h3 className="text-xl font-bold text-gray-800">#{ticket?.id}</h3>
                        <div className="flex gap-2 items-center mr-2">
                        {lastAssigned?.priority && (
  <button
    className={`flex rounded-md  p-0.5  text-sm font-bold text-white ${
      lastAssigned.priority === "High"
        ? "bg-[#F04438] border-[#F04438]"
        : lastAssigned.priority === "Medium"
        ? "bg-[#f79009] border-[#f79009] "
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
                        {/* <div>


                      </div> */}
    <div
  className="inline-flex items-center px-4 font-bold text-white bg-lime-500"
  style={{
    clipPath: 'polygon(0% 50%, 10px 0%, 100% 0%, 100% 100%, 10px 100%)'
  }}
>
  <span className="mr-2 w-2 h-2 bg-white rounded-full shadow-sm" />
                          
                         {ticket?.ticket_type_id === 1 ? (
  <span>Issue</span>
) : ticket?.ticket_type_id === 2 ? (
  <span>Service</span>
) : null}
</div>


                    </div>
                    {/* <h4 className="flex items-center text-lg font-bold text-gray-900">
                        {ticket?.issue_id == null?(<h4 className="text-gray-500 text-md"> - </h4>):(ticket?.issue.issue_title?.length > 35
    ? ticket.issue.issue_title.slice(0, 35) + '...'
    : ticket?.issue.issue_title)}
  {}
</h4> */}
{/* {ticket?.issue_id == null?( <p className="text-gray-500 text-md"> No Discription</p>):(<p className="text-gray-500 text-md">  {ticket?.issue.issue_description?.length > 35
    ? ticket.issue.issue_description.slice(0, 180) + '...'
    : ticket?.issue.issue_description}</p>)}
                   
                     */}
              



<p className="font-bold text-black text-md">
        Client issue : <span className="text-gray-500 text-md">
            {ticket?.issue_description?.length >30
            ?ticket?.issue_description.slice(0,30) + '...'
        
        :ticket?.issue_description}
        </span>
    </p>
                </div>
                              <div className="flex-start relative my-7 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 px-6 ">
                                  <div className="flex justify-between items-center w-full">
                                      <h3 className="text-2xl font-bold text-gray-800">{ticket?.client.client_name}</h3>
                                      {ticket?.service_subtype?.sub_service_name == 'Chargeable' &&
                                          <img
                                          src={unpaid}
                                          className="rounded-lg"
                                      />}
                                  </div>{" "}
                                      <h5>{ getCityNameFromAddress (ticket?.branch?.branch_address)}</h5>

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
                                              <span className={`font-medium text-yellow-600 rounded-md`}>
                                                  {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                              </span>
                                          ) : ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Rejected" ? (
                                              <div className="flex flex-row gap-2">
                                                  <span
                                                      onClick={() => setShowDetails(!showDetails)}
                                                      className={`font-medium text-red-600 underline rounded-md cursor-pointer hover:text-red-500`}
                                                  >
                                                      {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                                  </span>
                                                  <span
                                                      onClick={() => {
                                                          navigate(`/assignTechnicianToTicket/${ticket.id}`);
                                                      }}
                                                      className={`font-medium underline rounded-md cursor-pointer text-primary hover:scale-105`}
                                                  >
                                                      Re-Assign
                                                  </span>/
                                                  

                                                  
                                              </div>
                                          ) : ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status == "Accepted" ? (
                                              <span className={`font-medium text-green-600 rounded-md`}>
                                                  {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status}
                                              </span>
                                          ) : (
                                           
                                            
                                              <div className="flex flex-row gap-2">
                                              
                                              <span
                                                  onClick={() => navigate(`/assignTechnicianToTicket/${ticket.id}`)}
                                                  className={`px-2 text-sm font-medium underline rounded-md cursor-pointer text-primary hover:scale-105`}
                                              >
                                                  Assign
                                                  
                                              </span>
                                              /
                                              <span
                                                  onClick={() => handleRejectTicket({ticketId:ticket.id})}
                                                  className={`px-2 text-sm font-medium text-red-600 underline rounded-md cursor-pointer hover:scale-105`}
                                              >
                                                 Reject
                                                  
                                              </span>
                                            
                                            </div>
                                              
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

 {  ticket?.assign_ticket[ticket?.assign_ticket?.length - 1] && ticket?.assign_ticket[ticket?.assign_ticket?.length - 1]?.technician_assign_status==="Accepted"  &&(

<div className="flex items-center text-sm font-medium text-gray-700">
<span className="mr-0">
  Service Date:
  <span className="ml-1 font-bold text-black">
    {ticket?.service_request_date

      ?.split('-')
      .reverse()
      .join('-') || 'N/A' ||  ticket?.assign_ticket[ticket?.assign_ticket?.length - 1].technician_service_date}
  </span>
</span>
{
  ticket.assign_ticket.length > 0 ?(
    <button
  className="flex items-center  text-primary rounded-md px-3 py-1.5 hover:bg-primary-dark transition text-sm cursor-pointer"
>
  <PencilSquareIcon className="mr-2 w-4 h-4" />
  <span>Editz</span>
</button>

  ):(
     <button
  onClick={() => setOpenEditServiceDateModal(!openEditServiceDateModal)}
  className="flex items-center  text-primary rounded-md px-3 py-1.5 hover:bg-primary-dark transition text-sm cursor-pointer"
>
  <PencilSquareIcon className="mr-2 w-4 h-4" />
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
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center py-2 text-gray-700 rounded-lg transition"
      >
       Technician Assign History
        <IoIosArrowDropdown
          className={`ml-2 h-5 w-5 text- transform transition-transform duration-200 text-black  ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
       {/********************************** this is the view more btn to check the history ************************************************** */}

                              </div>

                             
                              
              

              <div className="flex-start flex w-[27%] min-w-[25%] max-w-[27%] flex-col justify-start gap-1 rounded-r-lg bg-[#006aff] py-7 relative overflow-hidden">
  {/* overflow-hidden prevents badge from making card visually bigger */}

  <div className="px-6 border-b-2">
    <div className="flex flex-col gap-1 items-start mb-1 text-sm">
      <h3 className="max-w-full text-sm font-medium text-white truncate">
        Created at {formatDate(ticket?.created_at)}
      </h3>
      <h3 className="max-w-full text-sm font-medium text-white truncate">
        {formatTime(ticket?.created_at)}
      </h3>
    </div>
  </div>

  <div className="flex flex-col gap-1 items-start px-6 mt-1 text-white">
    <p className="max-w-full text-sm font-medium truncate">
      Ticket Status: {ticket?.ticket_status}
    </p>
    <p className="max-w-full text-sm font-medium truncate">
      AMC Status: <span>{ticket?.amc_status === "N/A" ? "-" : ticket?.amc_status}</span>
    </p>
    <p className="max-w-full text-sm font-medium truncate">
      Service Type: <span>{ticket?.service_subtype?.sub_service_name}</span>
    </p>
    <p className="max-w-full text-sm font-medium truncate">
      Raised By: <span>{ticket?.raised_by}</span>
    </p>
    <Link
      to={`/viewticket/${ticket?.id}`}
      state={{ ticket }}
      className="inline-block max-w-full text-sm font-medium text-white underline truncate underline-offset-2 hover:underline"
    >
      View Details
    </Link>
  </div>

  {/* Badge for machine repair */}
  {ticket?.resolution_type == 1 && (
    <div className="flex absolute right-2 bottom-2 items-center pointer-events-none">
      {/* pointer-events-none so badge won't interfere with clicks */}
      
      {/* Icon */}
      <div className="bg-[#E0D4F5] p-2 rounded-full flex items-center justify-center">
        <img
          src={machineRepairIcon}
          alt="Machine Repair Icon"
          className="object-contain w-8 h-8"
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
            <EditServiceDate
             isOpen={openEditServiceDateModal}
             setIsOpen={setOpenEditServiceDateModal} 
             setFetchAgain={setFetchAgain}
            />
        </div>
        <AnimatePresence>
            {isOpen && (
              <div className="flex flex-col items-center mt-4 w-full">
                <motion.div 
                 initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="px-4 w-full max-w-5xl">
                  <div className="relative p-4 w-full">
                    {ticket.assign_ticket.length <= 0 ? (
                      <div className="flex flex-row justify-center items-center"> <img  src={technicianImage} alt="" className="w-14 h-14" /> <p>No history available.</p> </div>
                    ) : (
                      <div className="overflow-x-auto w-full">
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
      
        </div>
        </>

    );
};

export default NewBlueTicket;
