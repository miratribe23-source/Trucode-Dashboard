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



const Viewmaintainancehistory = () => {
  const [ticketHistory,setTicketHistory]= useState([])
  const location = useLocation();
 let clientProductId = location.pathname.split('/')[2];
 const today = format(new Date(), 'yyyy-MM-dd');
console.log("Clinet_product_id", clientProductId);

const arrayIndex=0;
function formatDate(dateString) {
   if(dateString==null){
    return "-";
  }
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Ensure two-digit month (Months are 0-based)
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

const fetchAllTicketsByClientProductId = async()=>{
  try {
    console.log("client_product_id",clientProductId)
    const response = await getAllTicketByClientProductId(clientProductId)

    if (response.status ==200){
      setTicketHistory(response.data);


    } 
      
      console.log("Response ", response)
  } catch (error) {
    console.log(error)
  }

}
useEffect(()=>{
 fetchAllTicketsByClientProductId()

},[])

  return (
    <div className="flex min-h-[1250px]  flex-col rounded-md m-4 bg-gray-200">
      <div className="relative w-full max-w-5xl rounded-xl bg-white  ml-1 ">
        {/* Ticket Number */}
        <div className="absolute -top-6 left-0 z-10 rounded-b-lg bg-primary px-16 py-3 font-bold text-white">
          Ticket #3333-1214
        </div>
      
        <div className="flex justify-between ">
          
          <div className="w-full ">

        
          <div className="grid grid-cols-4 row-gap-4 items-center justify-center  px-6 pt-12 ">
  {/* First Row */}
  {/* <div className="col-span-4 grid grid-cols-4 gap-4">
    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md mb-2">Product model</p>
      <div className="flex items-center space-x-2 pb-2">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.client_product?.product?.product_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md">Purchase Date</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.client_product?.purchase_date}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md">Branch</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.branch?.branch_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 py-4">
      <p className="font-semibold text-gray-400 text-md">POC Name / Number</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.department?.dpoc_name} / {ticketHistory[0]?.department?.dpoc_mobile_number}</p>
      </div>
    </div>
  </div> */}

  {/* Second Row */}
  <div className="col-span-4 grid grid-cols-4 gap-4 border-t">
    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md">Model Type</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.client_product?.product?.product_type?.product_type_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md">Warranty End Date</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.client_product?.warranty_end_date == null ? "Not Definded":ticketHistory[0]?.client_product?.warranty_end_date }</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-gray-400 text-md">AMC Status</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.client_product?.amc_end_date>today?"Active":"Expired"} </p>
      </div>
    </div>

    <div className="text-sm px-4 py-4">
      <p className="font-semibold text-gray-400 text-md">Support Contact</p>
      <div className="flex items-center">
        <p className="font-bold text-gray-900 text-md">{ticketHistory[0]?.department?.dpoc_name} /{ticketHistory[0]?.department?.dpoc_email}</p>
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
      <p className="font-semibold text-white text-md mb-2">Product model</p>
      <div className="flex items-center space-x-2 pb-2">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.client_product?.product?.product_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-white text-md">Purchase Date</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.client_product?.purchase_date}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-white text-md">Branch</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.branch?.branch_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 py-4">
      <p className="font-semibold text-white text-md">POC Name / Number</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.department?.dpoc_name} / {ticketHistory[0]?.department?.dpoc_mobile_number}</p>
      </div>
    </div>
  </div>

  {/* Second Row */}
  <div className="col-span-4 grid grid-cols-4 gap-4 border-t">
    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-white text-md">Model Type</p>
      <div className="flex items-center">
                    <p className="font-bold text-white text-md">{ticketHistory[0]?.client_product?.product?.product_type?.product_type_name}</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-white text-md">Warranty</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.client_product?.warranty_end_date == null ? "Not Definded":ticketHistory[0]?.client_product?.warranty_end_date }</p>
      </div>
    </div>

    <div className="text-sm px-4 border-r py-4">
      <p className="font-semibold text-white text-md">Status</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.client_product?.amc_end_date>today?"Active":"Expired"}</p>
      </div>
    </div>

    <div className="text-sm px-4 py-4">
      <p className="font-semibold text-white text-md">Support Contact</p>
      <div className="flex items-center">
        <p className="font-bold text-white text-md">{ticketHistory[0]?.department?.dpoc_name} / {ticketHistory[0]?.department?.dpoc_email}</p>
      </div>
    </div>
  </div>
</div>
</div>
       
      </div>



      <div className="relative w-full max-w-5xl rounded-xl bg-white  m-6 ">
        {/* Ticket Number */}
        <div className="absolute top-0 left-0 z-10 rounded-b-lg bg-primary px-16 py-3 font-bold text-white">
          Ticket #3333-1214
        </div>
        <div className="w-full pb-6  mt-28 border-2">
          <div className="w-full "> 
            {
              ticketHistory && ticketHistory.map((item,index)=>(
                <div className="grid grid-cols-[150px_620px] px-12 rounded-xl   text-black w-full mb-4 ">
          
          <div className="flex justify-center items-center  rounded-l-lg shadow-md">
  {
    item.ticket_status === "Closed" ? (
      <CiCircleCheck size={45} className="mt-5 ml-5 text-[#FA8E40]" />
    ) : item.ticket_status === "New" ? (
      <MdFiberNew size={45} className="mt-5 ml-5 text-[#FA8E40]" />
    ) : item.ticket_status === "Pending" ? (
      <MdOutlinePendingActions size={45} className="mt-5 ml-5 text-[#FA8E40]" />
    ) : item.ticket_status === "Ongoing" ? (
      <FaClockRotateLeft size={45} className="mt-5 ml-5 text-[#FA8E40]" />
    ) : null
  }
</div>


                  <div  className={`max-w-3xl text-white rounded-r-lg px-12 py-4 shadow-md 
  ${item.ticket_status === "New" ? "bg-blue-400" :
    item.ticket_status === "Closed" ? "bg-red-200": item.ticket_status==="Pending"? "bg-pink-400":item.ticket_status==="Ongoing"?"bg-yellow-300": "bg-orange-200" }`}
>
                    <div className="border-b-2 pb-3">
      
                    <h3 className="text-xl font-bold">{item.ticket_status}</h3>
                    </div>
      <div className="flex justify-between pt-3">
      
                    <div className=" flex flex-col justify-left">
      
                    <div className="flex flex-col space-y-4">
  {/* Flex container for each service date and API data */}
  <div className="flex justify-between items-center">
    <p className="font-semibold text-sm">Service Date: &nbsp;</p>
    <p className="text-sm">
      {item?.assign_ticket[
        item?.assign_ticket[arrayIndex]?.technician_assign_status === "Rejected"
          ? arrayIndex + 1
          : arrayIndex
      ]?.technician_service_date || "-"}
    </p>
  </div>

    {/* You can add more dynamic data in a similar way */}
    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">AMC Status:</p>
    <p className="text-sm">{item?.amc_status}</p>
  </div>
  
    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">Raise at : &nbsp; &nbsp; </p>
    <p className="text-sm">{formatDate(item?.created_at)}</p>
  </div>
  
</div>
 
 
                    </div>
                    <div className="flex flex-col space-y-4">

                    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">Raised By:</p>
    <p className="text-sm">{item?.raised_by}</p>
  </div>
                      
                    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">Mobile :</p>
    <p className="text-sm">{item?.mobile_number}</p>
  </div>
                      
                    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">Start Date : </p>
    <p className="text-sm">{item?.assign_ticket?.[item.assign_ticket.length - 1]?.start_date || "Not defined"}</p>
  </div>
                      
                    <div className="flex  items-center ">
    <p className="font-semibold text-sm mr-2">End Date : </p>
    <p className="text-sm"> {item?.assign_ticket?.[item.assign_ticket.length - 1]?.end_date || "Not defined"}</p>
  </div>
                      
                    {/* <p>: Ink Slot Damaged?</p> */}
                    </div>
      </div>
    
        <div className="flex mt-3">
    <p className="font-semibold text-sm">Ticket Type: &nbsp;</p>
    <p className="text-sm ">
      {
        item?.ticket_type?.name === "corrective_issue_ticket"
          ? <span>  Corrective   Issue  Ticket</span>
          : item?.ticket_type?.name === "corrective_service_ticket"
          ? 
          <span>Corrective  Service Ticket </span>
          : 
          <span>Preventive Service Ticket </span>
      }
    </p>
  
</div>
<div className="w-full mt-2">
        <p>Subject:&nbsp; {item?.issue?.issue_title}</p>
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

    </div>
  );
};

export default Viewmaintainancehistory;
