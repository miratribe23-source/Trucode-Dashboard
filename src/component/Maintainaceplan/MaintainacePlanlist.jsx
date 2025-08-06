import { useCallback, useEffect, useRef, useState } from "react";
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
import pro from "../../assets/product-image.jpg";
import { setProductsData } from "../../store/productSlice/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsAPI } from "../../api_services/productService";
import { getAllServices, viewServiceAPI } from "../../api_services/serviceService";
import { setServiceData } from "../../store/ServiceSlice/ServiceSlice";
import { data } from "autoprefixer";
import MaintainaceSkeleton from "./Loader/MaintainaceSkeleton";
import MaintainaceCreate from "./MaintainaceCreate";
import MaintainanceEdit from "./MaintainanceEdit";
import { fetchAllPlanList, fetchMaintenanceData } from "../../api_services/maintainceService";
import { setMaintenanceData } from "../../store/maintancePlanSlice/maintanceSlice";
import rajni from "../../assets/nodata.png";
import { HiDotsVertical } from "react-icons/hi";
import { AiOutlineEye } from "react-icons/ai";
import MaintainaceView from "./MaintainaceView";
import debounce from "lodash.debounce";
import { containsClass } from "@syncfusion/ej2-base";
import { Controls } from "reactflow";

import NoDataFound from "../UiComponents/NoDataFound"

const TECH_HEAD = [
  "Maintainace name",
  "Plan type",
  "Plan validity",
  "amount",
  "Preventive Visit's",
  "Corrective Visit's",
  "Action",
];

const TABLE_ROWS = [
  {
    id: 1,
    name: "John Snow",
    subService: "Consultation",
  },
  {
    id: 2,
    name: "John Snow",
    subService: "Installation",
  },
  {
    id: 3,
    name: "John Snow",
    subService: "Maintenance",
  },


];


const ITEMS_PER_PAGE = 8;

export function MaintainacePlanlist() {
    const topScrollRef = useRef(null);
      const bottomScrollRef = useRef(null);
      const tableWrapperRef = useRef(null);
      const [scrollWidth, setScrollWidth] = useState("80%");

  const dispatch = useDispatch();
  const maintanceData = useSelector((state) => state.maintenance.data)
  
  const [currentPage, setCurrentPage] = useState(1);
  const [fetchingData, setFetchingData] = useState(false);
  const [openAddMaintainaceplan, setOpenAddMaintainaceplans] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [searchTerm,setSearchTerm]=useState(null);
   const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;  
  
  
  const [openEditMaintainaceplan, setOpenEditMaintainaceplan] = useState(null);

  const [editMaintainaceData, setEditMaintainaceData] = useState(null); // Store fetched data

  const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

  const currentData = TABLE_ROWS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );
  
  const handleEditClick = (id) => {
    const selectedPlan = maintanceData.find(plan => plan.id === id);
    setEditMaintainaceData(selectedPlan); // Set the entire selected plan data
    setOpenEditMaintainaceplan(true);
  };
  



  const maintenanceAllServices = async () => {
    setFetchingData(true);

    try {
      const response = await fetchAllPlanList();

      if (response.status === 200) {

        dispatch(setMaintenanceData({ data: response.data.data }));
        setPageInfo({currentPage:response.data.current_page,totalPages:response.data.last_page})
      }
      setFetchingData(false);

    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };
  const handleSearch=useCallback((query)=>{
    if(debounce.current) clearTimeout(debounce.current);
    debounce.current=setTimeout(() => {
      fetchMaintenanceData(query).then((res)=>{
         dispatch(setMaintenanceData({ data: res.data }));

      })
      
    }, 500);




  })
const HandleChangeSearchTerm=(event) =>{
  setSearchTerm(event.target.value);
}




  useEffect(() => {
    maintenanceAllServices()
  }, [openAddMaintainaceplan, openEditMaintainaceplan]);
   useEffect(() => {
                      if (tableWrapperRef.current) {
                        setScrollWidth(tableWrapperRef.current.scrollWidth);
                      }
                    }, []);
                    useEffect(()=>{
                      handleSearch(searchTerm)

                    },[searchTerm])


                    console.log("ppppppppppppppppppp",pageInfo)


  return (
    <div className="mt-4 ">

      <div className="bg-white  flex flex-col w-full  shadow-2xl rounded-md">

        <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
          <input
            type="text"
            placeholder="Search Maintainace plan"
            className="w-full sm:w-80 md:w-96 lg:w-[200px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            onChange={HandleChangeSearchTerm}
          />

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
            {/* Dropdown for selecting records */}
            <select className="text-sm p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto">
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="30">30</option>
            </select>

            {/* Export Button */}
            <button className="text-sm px-4 py-2 flex items-center gap-1 bg-gray-200 text-gray-500 rounded-md hover:shadow-xl transition-all w-full sm:w-auto">

              <span className="font-bold"><BiExport size={15} /></span>

              Export
            </button>

            {/* Add Product Button */}


            <button
              onClick={() => setOpenAddMaintainaceplans(true)}

              className="text-sm px-4 py-2 flex items-center gap-1 bg-primary text-white rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
              <span className="font-bold"><IoMdAdd size={15} /></span>Add Maintainace Plan
            </button>

          </div>

        </div>
        <hr className="mx-2" />


       <div className="mx-2 overflow-x-auto">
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
                                     <th key={head} className="border-blue-gray-100 border-b p-4 ">
                                         <Typography variant="medium" color="black" className="text-sm font-medium leading-none">
                                             {head}
                                         </Typography>
                                     </th>
                                 ))}
                             </tr>
                         </thead>
                         {!maintanceData && fetchingData ? (
                        <MaintainaceSkeleton />
                    ) : (
                        <>
                            {maintanceData?.length <= 0 && !fetchingData ? (
                               <div className="w-[90vw] flex flex-col gap-2 items-center justify-center p-4">

            <NoDataFound/>

 
</div>

                             
                            ) : (
                                <tbody className="px-3 py-2">
                                    {maintanceData &&
                                        maintanceData?.map(({ id, plan_name, plan_validity, plan_type, plan_description, amount, preventive_visits, corrective_visits, status }, index) => {
                                            return (
                                                <tr key={id} className="border-blue-gray-50 border-blue-gray-10 p-4 border-b  text-xs font-normal">
                                                    <td    onClick={() => {
    setSelectedPlan({
      id,
      plan_name,
      plan_validity,
      plan_type,
      plan_description,
      amount,
      preventive_visits,
      corrective_visits,
    });
    // setIsModalOpen(true);
    console.log("Clicked row, opening modal");
  }} className="border-blue-gray-100 border-b p-4">{plan_name}</td>
                                                    <td
                                                     
                                                      
                                                        className="border-blue-gray-100 border-b p-4  "
                                                    >
                                                        {plan_type}
                                                    </td>
                                                    <td className="border-blue-gray-100 border-b p-4">{plan_validity}</td>
                                                    <td className="border-blue-gray-100 border-b p-4">{amount}</td>
                                                    <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                    {preventive_visits}
                                                    </td>
                                                    <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                    {corrective_visits}
                                                    </td>
                                                    
                                                    <td className="relative border-blue-gray-100 border-b p-4">
                                                      
                                                        <div className="flex justify-center gap-3 transition cursor-pointer  ">

                                                    <PencilSquareIcon 
                                                    
                                                    onClick={() => handleEditClick(id)}

                                                    className="h-4 w-4 text-gray-400  hover:bg-gray-200   "  /> 
                                                        </div>

                                                    </td>
                                                </tr>
                                            );
                                        })}
                                </tbody>
                            )}
                        </>
                    )}
          </table>
          </div>
          </div>
        </div>
        <div className="w-full flex items-end justify-end">
          <Pagination currentPage={pageInfo.currentPage} totalPages={pageInfo.totalPages} /> 
        </div>

        <MaintainaceCreate
          isOpen={openAddMaintainaceplan}
          setIsOpen={setOpenAddMaintainaceplans}
        />
         <MaintainanceEdit
      isOpen={openEditMaintainaceplan}
      setIsOpen={setOpenEditMaintainaceplan}
      maintainaceData={editMaintainaceData} // Pass the selected service data
    />
<MaintainaceView
  isOpen={isModalOpen}
  setIsOpen={setIsModalOpen}
  data={selectedPlan}
/>



      </div>
    </div>
  );
}

export default MaintainacePlanlist;
