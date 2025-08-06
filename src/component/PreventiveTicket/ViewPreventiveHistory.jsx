import React, { useEffect, useState } from "react";
import img from "../../assets/product-image.jpg"
import { FaClockRotateLeft } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { IoIosCloseCircle } from "react-icons/io";
import { CiCircleCheck } from "react-icons/ci";
import { MdOutlinePendingActions } from "react-icons/md";

import { MdFiberNew } from "react-icons/md";
import { getAllTicketByClientProductId } from "../../api_services/maintainceService";
import { format } from 'date-fns';
import { getAllPreventiveTicketsByClientProductIdWise } from "../../api_services/amcServices";
import { Controls } from "reactflow";
import { createPreventiveTicket } from "../../api_services/preventiveTicketServices";
import Swal from 'sweetalert2';


const ViewPreventiveHistory = () => {
    const [ticketHistory,setTicketHistory]= useState([])
    const[preventiveHistory,setPreventiveHistory]=useState([]);
    const [currentYearData,setCurrentYearData]=useState([]);
    const[fullData,setFullData]=useState();
    const [fetch,setFetchAgain]=useState(false);


      const location = useLocation();
     let clientProductId = location.pathname.split('/')[2];
     const today = format(new Date(), 'yyyy-MM-dd');
    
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
    const fetchAllPreventiveTicketsByClientProductId = async()=>{
      try {
        console.log("all data of preventvie client product id wise --> ",clientProductId)
        const response = await getAllPreventiveTicketsByClientProductIdWise(clientProductId)
        console.log("resp-----> ",response.data)    
        if (response.status ===200){
            setFullData(response.data.data[0])
          setPreventiveHistory(response.data.data[response.data.data.length-1]);
          // setPreventiveHistory(response.data.data[0])
    
        } 
          
      } catch (error) {
        console.log(error)
      }
    
    }

  useEffect(() => {
  fetchAllPreventiveTicketsByClientProductId();
}, [clientProductId, fetch]);

console.log("preventiveHistory0,preventiveHistory",preventiveHistory)

    // console.log("full response -->",fullData)
    // console.log("Hello bro i am current Year data ",currentYearData)
    const handleCreateTicket=async(scheduleId)=>{
      const payload={};
      payload.maintenance_visit_schedule_id=scheduleId
      payload.client_id = fullData?.client_product?.client?.id;
      payload.branch_id =fullData?.client_product?.branch_id;
      payload.department_id=fullData?.client_product?.department_id;
      payload.client_product_id=fullData?.client_product_id;
      payload.raised_by="Trucode Admin",
      payload.ticket_type_id=3,
      payload.client_address=fullData?.client_product?.branch?.branch_address;
      payload.amc_status="Active"
      payload.ticket_status="New",
      payload.visit_type_id=2
      payload.unique_code=fullData?.client_product?.unique_code;
      payload.service_subtype_id=1
      
console.log("paylod",payload)
try {
   const response =await createPreventiveTicket(payload);
console.log("000000000000000",response)

      if(response.status == 201) {
        setFetchAgain((prev) => !prev);

         Swal.fire({
    title: 'Success!',
    text: 'Preventive Ticket has been created.',
    icon: 'success',
    confirmButtonText: 'OK',
    confirmButtonColor: '#2563eb', // Tailwind's blue-600
  });
  

      }
  
} catch (error) {
   Swal.fire({
    title: 'Error!',
    text: 'Something went wrong while creating the ticket.',
    icon: 'error',
    confirmButtonText: 'Retry',
    confirmButtonColor: '#dc2626', // Tailwind red-600
  });
  
}
     






console.log("888888888",payload);


    }
    return (
        <div className="flex min-h-[1250px]  flex-col rounded-md m-4 bg-gray-200">
          <div className="relative w-full max-w-5xl rounded-xl bg-white  ml-1 ">
            {/* Ticket Number */}
            {/* <div className="absolute -top-6 left-0 z-10 rounded-b-lg bg-primary px-16 py-3 font-bold text-white">
            </div>
           */}
            <div className="flex justify-between ">
              
              <div className="w-full ">
    
            
              <div className="grid grid-cols-4 row-gap-4 items-center justify-center  px-6 pt-12 ">
    
      <div className="col-span-4 grid grid-cols-4 gap-4 border-t">
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-gray-400 text-md mb-4 ">Model Type</p>
          <div className="flex items-center">
            <p className="font-bold text-gray-900 text-md">
                {preventiveHistory?.client_product?.product?.product_type
              ?.product_type_name} 
          </p>
          </div>
        </div>
    
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-gray-400 text-md"> Warranty Start Date</p>
          <div className="flex items-center">
          {preventiveHistory?.schedules?.length > 0 && (
  <p className="font-bold text-gray-900 text-md">
    {preventiveHistory?.client_product?.product?.warranty_start_date == null
      ? "Not Defined"
      : preventiveHistory.client_product.product.warranty_start_date}
  </p>
)}

          </div>
        </div>
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-gray-400 text-md">Warranty End Date</p>
          <div className="flex items-center">
          {preventiveHistory?.schedules?.length > 0 && (
  <p className="font-bold text-gray-900 text-md">
    {preventiveHistory?.client_product?.product?.warranty_end_date == null
      ? "Not Defined"
      : preventiveHistory.client_product.product.warranty_end_date}
  </p>
)}

          </div>
        </div>
    
       
    
        <div className="text-sm px-4 py-4">
          <p className="font-semibold text-gray-400 text-md">Support Contact</p>
          <div className="flex items-center">

            {
                preventiveHistory?.schedules?.length > 0 && (
                    <p className="font-bold text-gray-900 text-md">{preventiveHistory?.client_product?.department?.dpoc_name} /{  preventiveHistory?.client_product?.department?.dpoc_email}</p>

                )
            }
           

          </div>
        </div>
      </div>
    </div>
    
          
              </div>
            </div>
    
    <div className="bg-primary  rounded-b-xl">
    <div className="grid grid-cols-4 row-gap-4 items-center justify-center px-6   border-b">
      {/* First Row */}
      <div className="col-span-4 grid grid-cols-4 gap-4">
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Product Name</p>
          <div className="flex items-center space-x-2 pb-2">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.product?.product_name}</p>
          </div>
        </div>
    
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Purchase Date</p>
          <div className="flex items-center">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.purchase_date}</p>
          </div>
        </div>
    
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Installation Date</p>
          <div className="flex items-center">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.installation_date}</p>
          </div>
        </div>
    
        
    
        <div className="text-sm px-4 py-4">
          <p className="font-semibold text-white text-md mb-2">Department </p>
          <div className="flex items-center">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.department?.department_name} </p>
          </div>
        </div>

      </div>
    
      {/* Second Row */}
      <div className="col-span-4 grid grid-cols-4 gap-4 border-t">
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Client</p>
          <div className="flex items-center">
                        <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.client?.client_name }</p>
          </div>
        </div>
    
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Branch</p>
          <div className="flex items-center">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.branch?.branch_name}</p>
          </div>
        </div>
    
        <div className="text-sm px-4 border-r py-4">
          <p className="font-semibold text-white text-md mb-2">Branch Address</p>
          <div className="flex items-center">
          <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.branch?.branch_address}</p>

          </div>
        </div>
    
        <div className="text-sm px-4 py-4">
          <p className="font-semibold text-white text-md mb-2">AMC Status</p>
          <div className="flex items-center">
            <p className="font-bold text-white text-md">{preventiveHistory?.client_product?.amc_end_date>today?"Active":"Expired"} </p>

          </div>
        </div>

      </div>
    </div>
    </div>
           
          </div>
    
    
    
          {preventiveHistory?.length === 0 ? ( 
  <div className="w-full max-w-md mx-auto mt-6 p-6 bg-white border border-gray-200 rounded-2xl shadow-md text-center">
    <h2 className="text-lg font-semibold text-gray-800 mb-2">No Data Available</h2>
    <p className="text-sm text-gray-500">There are no preventive schedules to show at the moment.</p>
  </div>
) :(


          <div className="relative w-full max-w-5xl rounded-xl bg-white   ml-1 mt-6 ">
            {/* Ticket Number */}
            <div className="absolute top-0 left-0 z-10 rounded-b-lg bg-primary px-16 py-3  font-bold text-white">
              Preventive Ticket 
            </div>
            <div className="w-full pb-6  mt-28 ">
              <div className="w-full "> 
                {
                  preventiveHistory?.schedules?.map((item,index)=>(
                    <div className="grid grid-cols-[150px_620px] px-12 rounded-xl   text-black w-full mb-4  ">
              
<div className="flex justify-center items-center  rounded-l-lg shadow-md bg-[#EBECF0]">
      {
        item.status === "Closed" ? (
          <CiCircleCheck size={45} className="mt-5 ml-5 text-[#FA8E40]" />
        ) : item.status === "New" ? (
          <MdFiberNew size={45} className="mt-5 ml-5 text-[#FA8E40]" />
        ) : item.status === "Pending" ? (
          <MdOutlinePendingActions size={45} className="mt-5 ml-5 text-[#FA8E40]" />
        ) : item.status === "Ongoing" ? (
          <FaClockRotateLeft size={45} className="mt-5 ml-5 text-[#1a1918]" />
        ) : <FaClockRotateLeft size={45} className="mt-5 ml-5  text-[#FA8E40]" />
      }
    </div> 
    
    
                      <div  className={`max-w-3xl text-gray rounded-r-lg px-12 py-4 shadow-md border-2 borderred
      ${item.status === "New" ? "bg-blue-400" :
        item.status === "Closed" ? "bg-red-200": item.ticket_status==="Pending"? "bg-red-500":item.status==="ongoing"?"bg-[#A4BFCF]": "bg-[#A4BFCF]" }`} 
        // last one is for upcoming
    >
                        <div className="border-b-2 pb-3 flex flex-row  justify-between">
          
                        <h3 className="text-xl font-bold"> Visit Number {item?.visit_number}</h3>
                                                <h3 className="text-sm font-bold"> Created At {formatDate( item?.created_at)
}</h3>

                        
                        </div>
          <div className="flex justify-between pt-3">
          
                        <div className=" flex flex-col justify-left">
                          
          
                        <div className="flex flex-col space-y-4">
                             {
        item?.ticket_id && (
          <div className="flex  items-center ">
        <p className="font-semibold text-sm mr-2">Ticket Number</p>
      <p className="inline-block rounded-lg border border-dashed border-white/40 bg-white/10 px-4 py-[6px] text-sm font-semibold text-white tracking-wide shadow-sm hover:shadow-md transition-all duration-200">
 <span className="text-white/90 text-xl">#{item?.ticket_id}</span>
</p>




      </div>

        )
      }
      {/* Flex container for each service date and API data */}
      <div className="flex justify-between items-center">
        
        <p className="font-semibold text-sm">Visit Date:</p>
        <p className="text-sm"> {formatDate(item.visit_date)}</p>
        {/* <p className="text-sm">
          {item?.assign_ticket[
            item?.assign_ticket[arrayIndex]?.technician_assign_status === "Rejected"
              ? arrayIndex + 1
              : arrayIndex
          ]?.technician_service_date || "-"}
        </p> */}
      </div>
    
        {/* You can add more dynamic data in a similar way */}
        <div className="flex  items-center ">
        <p className="font-semibold text-sm mr-2">Visit Status
        :</p>
        <p className="text-sm">{item?.status}</p>
      </div>
      
       
      
      
      {
        item.ticket_created==0 ? ( <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-4 rounded" onClick={()=>handleCreateTicket(item?.id)}>
  Create Ticket
</button>):(
          
<button
  className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-1 px-4 rounded cursor-not-allowed"
  disabled
>
  Ticket Created
</button>

        )

      }
     

      
    </div>
    
                        
                        
     
                        </div>
                         
          </div>
        
    
                      </div>
                    </div>
    
                  ))
                }
    
    
    
    
             
    
              {/* <div className="grid grid-cols-[150px_620px] px-12 rounded-xl   text-black w-full mb-4">
              
              <div className="flex justify-center items-center border-orange-400 rounded-l-lg shadow-md">
    
                <FaCheckCircle size={40} className="mt-1 text-[#54C104]" />
              </div>
                <div className="bg-[#54C104] max-w-3xl text-white rounded-r-lg px-12 py-4 shadow-md">
                  <div className="border-b-2 pb-3">
    
                  <h3 className="text-xl font-bold">Ongoing</h3>
                  </div>
    <div className="flex justify-between pt-3">
    
                  <div className="">
    
                  <p>Payment: Pending</p>
                  <p>Maintenance Date: 11-12-2025</p>
                  <p>Under Maintenance: Yes</p>
                  <p>Status: Active</p>
                  </div>
                  <div className="">
                    
                  <p>Raise at: 12-01-2025</p>
                  <p>Subject: Ink Slot Damaged?</p>
                  <p>Start date: 12-4-24</p>
                  <p>End date: 20-4-24</p>
                  </div>
    </div>
    
                </div>
              </div> */}
    
              {/* <div className="grid grid-cols-[150px_620px] px-12 rounded-xl   text-black w-full mb-4">
              
              <div className="flex justify-center items-center border-orange-400 rounded-l-lg shadow-md">
    
                <IoIosCloseCircle size={52} className="mt-1 text-[#A9A9A9]" />
              </div>
                <div className="bg-[#A9A9A9] max-w-3xl text-white rounded-r-lg px-12 py-4 shadow-md">
                  <div className="border-b-2 pb-3">
    
                  <h3 className="text-xl font-bold">Ongoing</h3>
                  </div>
    <div className="flex justify-between pt-3">
    
                  <div className="">
    
                  <p>Payment: Pending</p>
                  <p>Maintenance Date: 11-12-2025</p>
                  <p>Under Maintenance: Yes</p>
                  <p>Status: Active</p>
                  </div>
                  <div className="">
                    
                  <p>Raise at: 12-01-2025</p>
                  <p>Subject: Ink Slot Damaged?</p>
                  <p>Start date: 12-4-24</p>
                  <p>End date: 20-4-24</p>
                  </div>
    </div>
    
                </div>
              </div> */}
            </div>
            </div>
    
    
    
    
    
    
    
           
          </div>
)}

    
        </div>
      );
    
}

export default ViewPreventiveHistory
