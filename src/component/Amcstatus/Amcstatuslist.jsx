import { useCallback, useEffect, useRef, useState } from "react";

import {

  Typography,
  useSelect,
 
} from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import { fetchAMCTableData} from "../../api_services/amcServices"
import AmcstatusSkeleton from "./Loaders/AmcstatusSkeleton";
import AmcServiceSkeleton from "../AMC/Loaders/AmcServiceSkeleton";
import CreateSchedule from "./Form/CreateSchedule";
import debounce from "lodash.debounce";
import { useDispatch, useSelector } from "react-redux";
import { setAmcstatusForFilter } from "../../store/amcSlice/amcFilter";
const TECH_HEAD = [
  // "Client Code",
  "Client Name",
  "Printer Model",
  "Purchase Date",
  "AMC Status",
  // "Preventive Visits",
  // "Corrective Visits",
  "Branch",
  "Department",
  // "Renew Due",
  "Schedule Status",
  "Payment",
];

const TABLE_ROWS = [
  { code: 1, name: "John Snow", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "In Warranty", renewDue: "", payment: "done" },
  { code: 2, name: "Arya Stark", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "In Warranty", renewDue: "", payment: "done" },
  { code: 3, name: "Sansa Stark", PrinterModel: "H9TRUCODELCLaser650", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Expired", renewDue: "", payment: "" },
  { code: 4, name: "Tyrion Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "In Warranty", renewDue: "", payment: "done" },
  { code: 5, name: "Jaime Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Active", renewDue: "in 1 month", payment: "" },
  { code: 6, name: "Bran Stark", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "In Warranty", renewDue: "", payment: "done" },
  { code: 7, name: "Daenerys Targaryen", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Expired", renewDue: "", payment: "" },
  { code: 8, name: "Cersei Lannister", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Active", renewDue: "in 1 month", payment: "" },
  { code: 9, name: "Jon Snow", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Lifetime Free", renewDue: "", payment: "" },
  { code: 10, name: "Robb Stark", PrinterModel: "H9TRUCODE LC2000", purchaseDate: "10/10/2024", preventiveVists: 0, correctiveVists: 0, maintainceStatus: "Active", renewDue: "in 1 month", payment: "" },
];



const ITEMS_PER_PAGE = 8;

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

export function Amcstatuslist() {
  const amcStatus = useSelector((state) => state.amcFilter?.amc_status || "");


  const [currentPage, setCurrentPage] = useState(1);
  const [currentClientId, setCurrentClientId] = useState();
  const [currentProductId, setCurrentProductId] = useState();
  const [showCreateScheduleForm, setShowCreateScheduleForm] = useState(false);
  const [amcData,setAmcData]=useState([]);
  const[maintainceId,setMaintainceId]=useState();
  const [searchTerm,setSearchTerm] = useState(null);
  const dispatch=useDispatch()
  

  const topScrollRef = useRef(null);
const bottomScrollRef = useRef(null);
const tableWrapperRef = useRef(null);
const [scrollWidth, setScrollWidth] = useState("100%");


  const [openMenu, setOpenMenu] = useState(null); // Track which menu is open

// const[openScheduleModal,setOpenScheduleModal]=useState(false); //this is only for open the scheudle modal 

  // Calculate total pages
  const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

  // Get current page data
  const currentData = TABLE_ROWS;
console.log("open open open",showCreateScheduleForm)
  //this is the useEffect to fetch the table data 
  const handleMaintainceVisitDate=(visitId)=>{
    setMaintainceId(visitId)

  }
  const openScheduleModal=(client_product_id)=>{
    console.log("important ids client_product_id",client_product_id)
    // console.log("important ids maintenance_visit_detail_id",maintainceId);
    setCurrentProductId(client_product_id)
    // setMaintainceId(maintenance_visit_detail_id)
    setShowCreateScheduleForm(prev=>!prev)
  }
 
  const handleHandleChangeSearchTerm=(event)=>{
    setSearchTerm(event.target.value);

  }

const handleSearch=useCallback((query)=>{
  if(debounce.current) clearTimeout(debounce.current);
  debounce.current=setTimeout(()=>{
    fetchAMCTableData(query).then((res)=>{
      setAmcData(res.data)
    })
  },500)
})

const fetchData = async () => {
      try {
        const tableResp = await fetchAMCTableData(amcStatus);
        setAmcData(tableResp.data);
        
      } catch (error) {
        console.error("Error fetching AMC table data:", error);
      }
    };

useEffect(() => {
   
    fetchData();
  
}, [amcStatus]);

 useEffect(() => {
    return () => {
      dispatch(setAmcstatusForFilter(null)); // 👈 This clears the filter
    };
  }, [dispatch]);




   

//   useEffect(()=>{
// handleSearch(searchTerm)
//   },[searchTerm])

  console.log("****************************---->",amcData)
  return (
    <>
    
<div className="bg-white   flex flex-col w-full shadow-2xl rounded-md mt-4">
<div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
  <input 
    type="text" 
    placeholder="Search Client" 
    className="w-full sm:w-52 lg:w-[200px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    onChange={handleHandleChangeSearchTerm}
  />
  
  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto ">
  <h2 className="text-sm font-medium bg-red-100 rounded-md text-red-500 px-2 py-2">Expired AMC : 10</h2>
  <h2 className="text-sm font-medium bg-purple-100 rounded-md text-purple-500 px-2 py-2">Life Time : 3</h2>
  <h2 className="text-sm font-medium bg-green-100 rounded-md text-green-500 px-2 py-2">Active : 3</h2>
  <h2 className="text-sm font-medium bg-blue-100 rounded-md text-primary px-2 py-2">Warranty : 3</h2>

  </div>

</div>
  <hr className="mx-2"/>
  <div className="overflow-x-auto mx-2">
     {/* Top scroll bar */}

 {/* Top Scrollbar */}
  <div
    className="overflow-x-auto h-5"
    ref={topScrollRef}
    onScroll={(e) => {
      if (bottomScrollRef.current) {
        bottomScrollRef.current.scrollLeft = e.target.scrollLeft;
      }
    }}
  >
    <div style={{ width: scrollWidth }} />
  </div>

    {/* Actual scroll container */}
    <div
    className="overflow-x-auto"
    ref={bottomScrollRef}
    onScroll={(e) => {
      if (topScrollRef.current) {
        topScrollRef.current.scrollLeft = e.target.scrollLeft;
      }
    }}
  >
    <div ref={tableWrapperRef}>
  <table className="w-full min-w-max table-auto text-center">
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
      {amcData?.map(({ code,client_product_id, client, product, purchase_date, client_amc_status
,  amc_status, preventiveVists,correctiveVists,branch,department,renewDue,renewal_due_status, payment,maintenance_visit_details,warranty_status

 }, index) => {
        const isLast = index === currentData.length - 1;
        const rowClasses = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

        

        return (
          <tr key={index} className="text-xs font-normal border-b border-blue-gray-50 ">
            {/* <td className={rowClasses}>{code}</td> */}
            <td className={rowClasses}>{client
            }</td>
            <td className={rowClasses}>{product}</td>
            <td className={rowClasses}>{formatDate(purchase_date)}</td>
            <td className={rowClasses}>

  {amc_status === "Active" ? (
    <span className="rounded-md bg-green-200 px-2 py-1 text-xs font-semibold text-green-500">
      {amc_status}
    </span>
  ) : warranty_status === "In-Warranty" ? (
    <span className="rounded-md bg-blue-200 px-2 py-1 text-xs font-semibold text-primary">
      {warranty_status}
    </span>
  ) :  client_amc_status === "life_time_free" ? (
    <span className="rounded-md bg-purple-200 px-2 py-1 text-xs font-semibold text-purple-500">
          Lifetime Free

    </span>
  ) : client_amc_status!="regular"?(
    <span className="rounded-md bg-red-200 px-2 py-1 text-xs font-semibold text-purple-500">
      {amc_status}
    </span>
  ): (
    <span className="rounded-md bg-red-200 px-2 py-1 text-xs font-semibold text-red-500">
      {amc_status}
    </span>
  )}
</td>

            {/* <td className={rowClasses}>{preventiveVists}</td> */}
            {/* <td className={rowClasses}>{correctiveVists}</td> */}
            <td className={rowClasses}>{branch}</td>
            <td className={rowClasses}>{department}</td>
            {/* <td className={rowClasses}>{renewDue?.length <=0 ? "-" : <>renewal_due_status</>}</td> */}
            {/* <td className={rowClasses}>{renewal_due_status}</td> */}
            <td className={rowClasses}>
  {maintenance_visit_details[maintenance_visit_details.length - 1]?.status === "not scheduled" ? (
 <button
 onClick={() => {
   openScheduleModal(client_product_id);
   if (maintenance_visit_details.length > 0) {
    const lastId = maintenance_visit_details[maintenance_visit_details.length - 1].maintenance_visit_detail_id;
    // use lastId directly in whatever logic needs it
handleMaintainceVisitDate(lastId);
console.log("maintaince Id is 00000000000",lastId)
  } else {
    console.warn("No maintenance visit details found");
  }
  
  
 }}
 className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold py-1 px-2 rounded"
>
 Schedule
</button>

  ) : (
    <span className=" text-sm">
      {maintenance_visit_details[maintenance_visit_details.length - 1]?.status}
    </span>
  )}
</td>



            <td className="p-4">
              {amc_status === "In Warranty" ? (
                <div className="flex justify-center">
                  payment
                </div>
              ) : amc_status === "Active" ? 
                <div className="flex justify-center space-x-2">
                     
                 <button
            type="button" 
             className="rounded-md bg-green-500 px-3 py-2 text-sm   font-semibold text-white"
            >
            Done </button> 

                 
                </div>:  warranty_status === "In-Warranty"? "-"
                : amc_status === "Expired" || amc_status==="N/A" && client_amc_status ==="regular" ? <div className="flex justify-center space-x-2">

                <Link to={`/AMCdetail/${client_product_id}`}>
                
               <button
   type="button"
     className="rounded-md bg-red-500 px-3 py-2 text-sm  font-semibold text-white"
  >
Renew        </button>
                </Link>

               
              </div> : "-"
              }
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>
</div>
</div>


 

        

        
        {/* <AmcstatusSkeleton /> */}
        <CreateSchedule isOpen={showCreateScheduleForm} setIsOpen={setShowCreateScheduleForm} currentClientId={currentClientId} setCurrentClientId={setCurrentClientId} currentProductId={currentProductId} setCurrentProductId={setCurrentProductId} maintainceId={maintainceId}/>
 <div className="w-full flex items-end justify-end">
  <Pagination currentPage={1} totalPages={1}/>
 </div>
    </div>
    </>
  );
}

export default Amcstatuslist;
