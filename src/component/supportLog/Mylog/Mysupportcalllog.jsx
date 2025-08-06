import React, { useEffect, useState } from "react";
import {

    Typography,

} from "@material-tailwind/react";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { EyeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Pagination from "../../UiComponents/Pagination";
import { IoMdAdd } from "react-icons/io";
import { getAllmyLogAPIsupport } from "../../../api_services/mysupportlog";
import { getCurrentClientLogAPI, getMyLogCurrentClientAPI } from "../../../api_services/clientLogService";
import { getCurrentClientAPI } from "../../../api_services/clientServices";
import { viewCurrentProduct } from "../../../api_services/assignedProduct";
import { fielUrl } from "../../../config/url";
const DEPT_HEAD = [

    "Client Name",
    "Branch Name",
    "Department Name",
    "Point of Contact",
    "Mobile No",
    "Email Id",
    "Action",
];
const PRINT_HEAD = [

    "Client Name",
    "Branch Name",
    "Department Name",
    "Point of Contact",
    "Mobile No",
    "Email Id",
    "Action",
];
const TECH_HEAD = [

    "Client Log Id",
    "Support Person Name",
    "Date",
    "Duration",
    "Start Time",
    "End Time",
    "Call Status",
];
const TABLE_ROWS = [
    {
        ticketId: "T001",
        ticketStatus: "Open",
        clientName: "John Doe",
        clientNo: "C001",
        duration: "2 hours",
        date: "2024-03-01",
        remark: "Follow-up required",
        callStatus: "Recived",

    },
    {
        ticketId: "T002",
        ticketStatus: "In Progress",
        clientName: "Jane Smith",
        clientNo: "C002",
        duration: "1 hour",
        date: "2024-02-28",
        remark: "Waiting for response",
        callStatus: "Not recived",

    },
    {
        ticketId: "T003",
        ticketStatus: "Closed",
        clientName: "Michael Johnson",
        clientNo: "C003",
        duration: "3 hours",
        date: "2024-02-25",
        remark: "Issue resolved",
        callStatus: "Recived",

    },
];
// Card Data
const CLIENT_CARDS = [
    {
        clientCode: "C001",
        clientName: "ABC Corporation",
        pointOfContact: "John Doe",
        mobileNo: "9876543210",
        branchName: "New York",
    },

];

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
const formatDuration = (seconds) => {
    if (!seconds) return "00:00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  };
const ITEMS_PER_PAGE = 8;
const Mysupportcalllog = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [openMenu, setOpenMenu] = useState(null);
    const [fetchingData, setFetchingData] = useState(false);
    const [logData, setLogData] = useState([]); // Store fetched API data

   
       const [clientInfo,setClientInfo]=useState();
       const [clientDeptAndProductInfo,setClientDeptAndProductInfo]=useState();
       const[issueInfo,setIssueInfo]=useState();
       const[showInfo,setShowInfo]=useState(false)
    
    
    // Calculate total pages
    const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);
    // Get current page data
    const currentData = TABLE_ROWS.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );
    


// const fetchcalllog 
// 
const fetchLogData = async (call_support_id) => {
        setFetchingData(true);
        try {
            const response = await getAllmyLogAPIsupport(call_support_id);
                setLogData(response); 
                console.log("resposssssss",response)
            
        } catch (error) {
            console.error("Error fetching logs:", error.message);
        } finally {
            setFetchingData(false);
        }
    };

    const fetchCurrentClientLogs = async(client_log_id) =>{
          try{
            let id =  client_log_id;
            const response = await getMyLogCurrentClientAPI(id);
            setIssueInfo(response.data)
            if(response.status == 200){
                const client_id = response.data.client_id;
                const client_product_id = response.data.client_product_id;
                const response2 = await getCurrentClientAPI(client_id);
                setClientInfo(response2.data) //store the client info here 
    
                // this is for the view all products 
                const response3 = await viewCurrentProduct(client_product_id);
                setClientDeptAndProductInfo(response3);
    
                setShowInfo(true);
                
                
            }else{
              Swal.fire({
                title:'Error',
                text:'Something Went Wrong',
                icon:'error',
                draggable: true,
              })
            }
          }catch(err){
            console.log(err);
          }
        }

    // Fetch logs on component load
    useEffect(() => {
        const call_support_id = localStorage.getItem('call_support_id');
        fetchLogData(call_support_id);
    }, []);
    return (
        <div className="  ">
            <div className="flex flex-col lg:flex-row justify-center gap-6 px-4 py-6">
                {/* Left Column - Table (800px max width) */}
                <div className="flex flex-col gap-5">

                    <div className="bg-white max-w-[700px] w-full  shadow-2xl rounded-md">
                        {/* Search and Controls */}

                        <Typography
                            variant="h6"
                            color="blue-gray"
                            className="font-bold text-xl  px-4 pt-6"
                        >My Call Log
                        </Typography>
                        <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6">

                            {/* Search Input */}
                            <input
                                type="text"
                                placeholder="Search Log"
                                className="w-full sm:w-80 md:w-60 lg:w-[400px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            {/* Dropdown and Add Button */}
                            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
                                {/* Dropdown */}
                                <select className="text-sm p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto">
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                    <option value="30">30</option>
                                </select>

                                {/* Add Department Button */}
                                {/* <button className="text-sm px-4 py-2 flex items-center gap-1 bg-primary text-white rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
                                    <span className="font-bold">
                                        <IoMdAdd size={15} />
                                    </span>
                                    Add Department
                                </button> */}
                            </div>
                        </div>
                        <hr className="mx-2" />
                        {/* Table Section */}
                        <div className="overflow-x-auto mx-2">
                            <table className="w-full min-w-max table-auto text-left">
                                <thead>
                                    <tr>
                                        {TECH_HEAD.map((head) => (
                                            <th
                                                key={head}
                                                className="border-b border-blue-gray-100 p-4 text-sm font-normal text-gray-700"
                                            >
                                                {head}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                {logData.map((log, index) => {
                    const {
                      id,
                      client_log_id,
                      call_support,
                      call_date,
                      call_start_time,
                      call_end_time,
                      call_duration,
                      call_status,
                    } = log;

                    const isLast = index === logData.length - 1;
                    const classes = isLast
                    ? "px-6 py-4"
                    : "px-6 py-4 border-b border-blue-gray-50";

                  return (
                    <tr
                      key={id}
                      className="text-xs font-normal border-b border-blue-gray-50 cursor-pointer hover:scale-105 hover transition-all "
                      onClick={() => { console.log("Hitting"); fetchCurrentClientLogs(client_log_id) }}
                    >
                        {/* <td className={classes}>{id}</td> */}
                          <td className={classes}>{client_log_id}</td>
                        <td className={classes}>
                          {call_support?.call_support_name || "N/A"}
                        </td>
                        <td className={classes}>
                          {formatDate(call_date) || "N/A"}
                        </td>
                        <td className={classes}>
                          {formatDuration(call_duration) || "N/A"}
                        </td>
                        <td className={classes}>
                          {call_start_time || "N/A"}
                        </td>
                        <td className={classes}>
                          {call_end_time || "N/A"}
                        </td>
                        <td className="py-2 pl-4">
                          {call_status?.call_status_name === "Call Received" ? (
                            <span className="rounded-md bg-green-200 px-2 py-1 text-xs font-semibold text-green-500">
                              Received
                            </span>
                          ) : (
                            <span className="rounded-md bg-red-200 px-2 py-1 text-xs font-semibold text-red-500">
                              Not Received
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="w-full flex items-end justify-end px-4 py-4">
                            <Pagination currentPage={1} totalPages={1} />
                        </div>
                    </div>
                </div>
                {/* Right Column - Cards (400px max width) */}

                          <div className="flex flex-col item-center space-y-0  gap-3">
                         
                                   {/* first will be client Info */}
                         
                                   <div className="w-full lg:w-[350px] ">
                         
                                     <div className="  bg-white rounded-md shadow-sm ">
                         
                                       <div className=" mb-4">
                                         <div className="p-4 space-y-2">
                         
                                           <p
                                             variant="h6"
                                             color="blue-gray"
                                             className="font-bold text-sm "
                                           >
                                             CLIENT DETAILS</p>
                         
                                           <div className="flex justify-between">
                         
                                             <p variant="normal" className="text-sm font-normal ml-1">
                                               Client Name : &nbsp;
                                               <span className="font-bold text-green-500">{clientInfo?.client_name || "-"}</span>
                                             </p>
                                             {/* <p variant="normal" className="text-sm font-normal ml-1">
                                                                     Status:
                                                                     <span className="font-bold text-gray-700">:{issueInfo?.status||"-"}</span>
                                                                 </p> */}
                         
                                           </div>
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Owner Name :
                                             <span className="font-bold text-gray-700"> {clientInfo?.poc_name || "-"
                                             } </span>
                                           </p>
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Owener Email :
                                             <span className="font-bold text-gray-700"> {clientInfo?.poc_email || "-"
                                             } </span>
                                           </p>
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Owener Mobile :
                                             <span className="font-bold text-gray-700"> {clientInfo?.poc_mobile_number || "-"
                                             } </span>
                                           </p>
                         
                                           <div className="flex justify-between">
                         
                                             <p variant="normal" className="text-sm font-normal ml-1">
                                               Branch Count : &nbsp;
                                               <span className="font-bold text-gray-700">{clientInfo?.branches?.length ?? "0"}</span>
                                             </p>
                                             <p variant="normal" className="text-sm font-normal ml-1 mr-2">
                                               Department Count :&nbsp;
                                               <span className="font-bold text-gray-700">:{clientInfo?.departments?.length ?? "0"}</span>
                         
                                             </p>
                         
                                           </div>
                         
                         
                                         </div>
                                       </div>
                         
                                     </div>
                                   </div>
                         
                         
                                   {/* this is for to show the client issue Info information */}
                                   <div className="w-full lg:w-[350px]  ">
                         
                                     <div className=" bg-white rounded-md shadow-sm ">
                         
                                       <div className=" mb-2">
                                         <div className="p-1 space-y-1">
                         
                         
                                           <p
                                             variant="h6"
                                             color="blue-gray"
                                             className="font-bold text-sm pl-1 "
                                           >
                                             ISSUE DETAILS</p>
                         
                                           <div className="flex justify-between">
                         
                                             <p variant="normal" className="text-sm font-normal pl-1">
                                               Issue Title:&nbsp;
                                               <span className="font-bold text-gray-700">{issueInfo?.issue?.issue_title || "-"}</span>
                                             </p>
                                             <p variant="normal" className="font-normal pr-1 mr-2">
                                               Status:
                                               <span className="font-bold text-gray-700">:{issueInfo?.status || "-"}</span>
                                             </p>
                         
                                           </div>
                                           <p variant="normal" className="text-sm font-normal pl-1">
                                             Issue Description:&nbsp;
                                             <span className="font-bold text-gray-700"> {issueInfo?.issue?.issue_description || "-"
                                             } </span>
                                           </p>
                                           {/* <p variant="normal" className="text-sm font-normal ml-1">
                                                                 Call detail:{" "}
                                                                 <span className="font-bold text-gray-700"> 5634634634' </span>
                                                             </p> */}
                         
                                         </div>
                                       </div>
                         
                                     </div>
                                   </div>
                         
                                   {/* *******************this is for the Department and Product Info  ******************************************* */}
                                   <div className="w-full lg:w-[350px] ">
                         
                                     <div className="  bg-white rounded-md shadow-sm ">
                         
                                       <div className=" mb-2 ">
                                         <div className="p-1 space-y-1">
                         
                                           <p
                                             variant="h6"
                                             color="blue-gray"
                                             className="font-bold text-sm pl-1"
                                           >
                                             DEPARTMENT & PRODUCT DETAILS</p>
                         
                         
                                           <p variant="normal" className="text-sm font-normal pl-1">
                                             Branch Name : &nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.branch?.branch_name
                                               || "-"}</span>
                                           </p>
                         
                                           <p variant="normal" className="text-sm font-normal pl-1">
                                             Branch Address: &nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.branch?.branch_address
                                               || "-"}</span>
                                           </p>
                         
                                           <div className="flex justify-between">
                         
                         
                         
                                             <p variant="normal" className="text-sm font-normal pl-1">
                                               Department Name : &nbsp;
                                               <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.department?.department_name
                                                 || "-"}</span>
                                             </p>
                                             {/* <p variant="normal" className="text-sm font-normal ml-1">
                                                                     Status:
                                                                     <span className="font-bold text-gray-700">:{issueInfo?.status||"-"}</span>
                                                                 </p> */}
                         
                                           </div>
                         
                                           <p variant="normal" className="text-sm font-normal pl-1">
                                             DPOC Name:&nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.department?.dpoc_name
                         
                                               || "-"}</span>
                                           </p>
                         
                         
                                           <p variant="normal" className="text-sm font-normal pl-1">
                                             DPOC Mobile:{" "}&nbsp;
                                             <span className="font-bold text-gray-700"> {clientDeptAndProductInfo?.department?.dpoc_mobile_number || "-"
                                             } </span>
                                           </p>
                         
                         
                                           {/* this is for to show the products info */}
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Product Name : &nbsp;
                                             <span className="font-bold text-gray-700"> {clientDeptAndProductInfo?.product?.
                                               product_name || "-"
                                             } </span>
                                           </p>
                         
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Invoice Number : &nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.product?.product_invoice_number
                         
                                               || "-"}</span>
                                           </p>
                         
                         
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Unique Code : &nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.product?.unique_code
                         
                         
                                               || "-"}</span>
                                           </p>
                         
                                           <p variant="normal" className="text-sm font-normal ml-1">
                                             Warrenty :&nbsp;
                                             <span className="font-bold text-gray-700">{clientDeptAndProductInfo?.product?.warranty || "-"}</span>
                                           </p>
                         
                                           {
                                             clientDeptAndProductInfo && <p variant="normal" className="font-normal flex ml-1">
                                               Product Image:
                                               <img
                                                 src={`${fielUrl}${clientDeptAndProductInfo?.product?.product_image}`}
                                                 alt="product"
                                                 width={150} // Adjust width as needed
                                                 height={150} // Adjust height as needed
                                                 className="object-cover rounded-lg border border-gray-300 ml-5" // Tailwind classes for styling
                                               />
                                             </p>
                                           }
                         
                         
                         
                         
                         
                                         </div>
                                       </div>
                         
                                     </div>
                                   </div>
                         
                                   {/* *****************************This is for Client Info *************************** */}
                         
                         
                                 </div>
                                
            </div>

        </div>
    );
};

export default Mysupportcalllog;
