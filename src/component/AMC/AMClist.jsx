import { useEffect, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import {
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  CardFooter,
  IconButton,
  Input,
  Switch,
} from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import AmcServiceSkeleton from "./Loaders/AmcServiceSkeleton";
import { fetchAllAmcCorrectiveServiceTickets, fetchAMCTableData} from "../../api_services/amcServices"
import { useDispatch, useSelector } from "react-redux";
import { setTicketData } from "../../store/amcSlice/serviceTicketSlice";
const TECH_HEAD = [
  "Client Name",
  "Branch Name",
  "Department Name",
  "Printer Name",
  "Printer Model",
  "Schedule Date",
  "Warranty Status",
  "Action",
];

const TABLE_ROWS = [
  { code:1,  name: "John Snow", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"In Warranty",warrentryStatus:"Warranty", serviceType:"machine repair" ,action:"assigned"},
  { code:2, name: "Arya Stark", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"In Warranty", warrentryStatus:"Warranty",serviceType:"machine replace", action:""},
  {code:3, name: "Sansa Stark", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024",maintainceStatus:"In Warranty", warrentryStatus:"Warranty", serviceType:"machine repair" , action:"assigned"},
  { code:4,name: "Tyrion Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"In Warranty", warrentryStatus:"Warranty", serviceType:"other" , action:""},
  {code:5, name: "Jaime Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024",maintainceStatus:"Out of Warranty",  warrentryStatus:"Warranty",serviceType:"machine replace", action:"assigned" },
  {code:6, name: "Bran Stark", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"In Warranty", warrentryStatus:"Warranty", serviceType:"machine repair", action:"assigned" },
  {code:7, name: "Daenerys Targaryen", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"Out of Warranty", warrentryStatus:"Warranty", serviceType:"other" , action:""},
  { code:8, name: "Cersei Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"In Warranty",  warrentryStatus:"Warranty",serviceType:"machine repair", action:"assigned"},
  {code:9, name: "Jon Snow", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024",maintainceStatus:"In Warranty", warrentryStatus:"Warranty", serviceType:"machine replace", action:"assigned"},
  {code:10, name: "Robb Stark", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", serviceReqDate: "10/10/2024", maintainceStatus:"Out of Warranty", warrentryStatus:"Warranty", serviceType:"machine repair", action:"assigned"},
];


const ITEMS_PER_PAGE = 8;

export function AMClist() {
  const dispatch=useDispatch();

  const ticketData=useSelector((state)=>state.amcServiceTicket.data);

  const [currentPage, setCurrentPage] = useState(1);
  const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
  const [loading,setIsLoading]=useState(false);

  // Calculate total pages
  const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

  // Get current page data
  const currentData = TABLE_ROWS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  const fetchAllTicketData=async()=>{
    setIsLoading(true)
    try {
    const response = await fetchAllAmcCorrectiveServiceTickets();
    if(response.status===200){
      dispatch(setTicketData({ data: response.data }));

    }
      
    } catch (error) {
      console.log("error",error)
      
    }
    finally{
      setIsLoading(false)
    }

  }

  //this is the useEffect to fetch the table data 
  useEffect(() => {
     
    fetchAllTicketData()
  }, []);

console.log("final data is here ",ticketData)

  return (
<div className="bg-white   flex flex-col w-full shadow-2xl rounded-md mt-4">

<div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
  <input 
    type="text" 
    placeholder="Search Client" 
    className="w-full sm:w-80 md:w-96 lg:w-[400px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  />
  
  <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto ">
    {/* Dropdown for selecting records */}
    <select className="text-sm p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto">
      <option value="10">10</option>
      <option value="20">20</option>
      <option value="30">30</option>
    </select>
    
    {/* Export Button */}
    <button className="text-sm px-4 py-2 flex items-center gap-1 bg-gray-200 text-gray-500 rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
     
      <span className="font-bold"><BiExport size={15}/></span>

      Export
    </button>
    
    {/* Add Technician Button */}
    <button className="text-sm px-4 py-2 flex items-center gap-1 bg-primary text-white rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
      <span className="font-bold"><IoMdAdd size={15}/></span>Add AMC
    </button>
  </div>

</div>
  <hr className="mx-2"/>
  <div className="overflow-x-auto mx-2 ">
  {/* <table className="w-full min-w-max table-auto text-center">
             <thead>
                <tr>
                  {TECH_HEAD.map((head) => (
                    <th key={head} className="border-b border-blue-gray-100  p-4">
                      <Typography variant="medium" color="black" className="font-medium text-sm leading-none ">
                        {head}
                      </Typography>
                    </th>
                  ))}
                </tr>
              </thead>
    <tbody>
      {currentData.map(({ code, name, PrinterModel, purchaseDate, serviceReqDate, maintainceStatus, warrentryStatus, serviceType, action }, index) => {
        const isLast = index === currentData.length - 1;
        const rowClasses = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

        return (
          <tr key={index} className="text-xs font-normal border-b border-blue-gray-50">
            <td className={rowClasses}>{code}</td>
            <td className={rowClasses}>{name}</td>
            <td className={rowClasses}>{PrinterModel}</td>
            <td className={rowClasses}>{purchaseDate}</td>
            <td className={rowClasses}>{serviceReqDate}</td>
            <td className={rowClasses}>{maintainceStatus}</td>
            <td className={rowClasses}>{warrentryStatus}</td>
            <td className={rowClasses}>{serviceType}</td>

            <td className="p-4">
              {action === "assigned" ? (
                <div className="flex justify-center">
                  <button
                    type="button"
                    className="rounded-md bg-blue-200 px-3 py-2 text-sm font-semibold text-primary"
                  >
                    Assigned
                  </button>
                </div>
              ) : (
                <div className="flex justify-center space-x-2">
                  <Link to="/assigntechnician">
                  
                 <button
     type="button"
       className="rounded-md bg-green-200 px-3 py-2 text-sm  font-semibold text-green-500"
    >
    Accept
        </button>
                  </Link>

                  <button
                    type="button"
                    className="rounded-md bg-red-200 px-3 py-2 text-sm  font-semibold text-red-500"
                  >
                    Reject
                  </button>
                </div>
              )}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table> */}
  <div class="p-1 max-w-6xl mx-auto bg-white rounded-2xl shadow-md">
  <div className="overflow-x-auto">
  {loading ? (
    <AmcServiceSkeleton />
  ) : (
    <table className="min-w-full border border-gray-100 border-collapse">
      <thead>
        <tr className="bg-[#3986DA] text-white">
          {TECH_HEAD.map((item, index) => (
            <th
              key={index}
              className="px-4 py-2 text-left border-r border-b text-sm border-gray-300"
            >
              {item}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {
          ticketData?.map((item)=>(
            <tr>
            <td className="border-r border-b border-gray-100">
            <div className="w-full px-2 py-1 border-gray-300 outline-none">
               {item?.client?.client_name || "-"}
      </div>
               
            </td>
            <td className="border-r border-b border-gray-100">
            <div className="w-full px-2 py-1 border-gray-300 outline-none">
               {item?.branch?.branch_name || "-"}
      </div>
              {/* <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              /> */}
            </td>
            <td className="border-r border-b border-gray-100">
            <div className="w-full px-2 py-1 border-gray-300 outline-none">
               {item?.department?.department_name || "-"}
            </div>
              {/* <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              /> */}
            </td>
            <td className="border-r border-b border-gray-100">
            <div className="w-full px-2 py-1 border-gray-300 outline-none">
               {item?.client_product?.product?.product_name || "-"}
            </div>
              {/* <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              /> */}
            </td>
            <td className="border-r border-b border-gray-100">
                    {item?.client_product?.product?.product_type?.product_type_name || "-"}
              {/* <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              /> */}
            </td>
            <td className="border-r border-b border-gray-100">
              <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              />
            </td>
            <td className="border-r border-b border-gray-100">
              <input
                type="text"
                className="w-full px-2 py-1 border-gray-300 outline-none"
              />
            </td>
            <td className="border-b border-gray-100 text-center flex flex-row">
              <button className="bg-[#54C104] text-white px-1 py-1 m-1 text-sm rounded-md hover:bg-blue-700">
                Assign
              </button>
              <button className="bg-[#D32F2F] text-white px-1 py-1 m-1 text-sm rounded-md hover:bg-blue-700">
                ReSchedule
              </button>
            </td>
          </tr>

          ))
        }
       
      </tbody>
    </table>
  )}
</div>

</div>


 
</div>


 <div className="w-full flex items-end justify-end">
  <Pagination currentPage={1} totalPages={15}/>
 </div>
    </div>
  );
}

export default AMClist;
