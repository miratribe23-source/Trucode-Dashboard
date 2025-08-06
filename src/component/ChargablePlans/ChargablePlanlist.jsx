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
import MaintainaceSkeleton from "./Loader/MaintainaceSkeleton";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import pro from "../../assets/product-image.jpg";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllChargableData } from "../../api_services/ChargablePlans";
import { setChargableeData } from "../../store/chargablePlanSlice/chargableSlice";
import ChargablePlanView from "./ChargablePlanView";
import ChargableCreate from "./ChargableCreate";
import debounce from "lodash.debounce";
import ChargablePlanEdit from "./ChargablePlanEdit";


const TECH_HEAD = [
    "Plan Name",
    "Visit Area",
    "Amount",

    "Visit Distance",
    "GST Percentage",
    "GST amount",
    "Total Amount",
    "Action",
  ];
  
 
  

const ChargablePlanlist = () => {
   const topScrollRef = useRef(null);
      const bottomScrollRef = useRef(null);
      const tableWrapperRef = useRef(null);
      const [scrollWidth, setScrollWidth] = useState("100%");
    const dispatch = useDispatch();
    // all usestate are here
    const chargableData=useSelector((state)=>state.chargablePlans?.data);
    const [openAddMaintainaceplan, setOpenAddMaintainaceplans] = useState(false);//to create new chargable plan

    const [isModalOpen, setIsModalOpen] = useState(false); //to open the view modal
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [openEditPlan,setOpenEditPlan]=useState(false);
    const [editPlanId,setEditPlanId] = useState(null)

    const [currentPage, setCurrentPage] = useState(1);
    const [fetchingData, setFetchingData] = useState(false);
    const [searchTerm,setSearchTerm]=useState(null);
    
     const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;  

 

    // import functions
    const handleEditClick=(planId)=>{
      setEditPlanId(planId);
      setOpenEditPlan(true)

    }
    const fetchAllCharblePlans=async()=>{
        setFetchingData(true);
        try {
            const response=await fetchAllChargableData();
            if(response.status===200){
              
                dispatch(setChargableeData({data:response.data}));

                setFetchingData(false);
            }
            
        } catch (error) {
            console.log(error)
            
        }
    }

     const handleSearch=useCallback((query)=>{
      if (debounce.current) clearTimeout(debounce.current);
      debounce.current=setTimeout( ()=>{
        fetchAllChargableData(query).then((res)=>{
           dispatch(setChargableeData({data:res.data}));

        })


      })
     })

    const HandleChangeSearchTerm=(event)=>{
      setSearchTerm(event.target.value);
    }
useEffect(()=>{
    fetchAllCharblePlans();

},[openAddMaintainaceplan,openEditPlan])
  useEffect(() => {
                    if (tableWrapperRef.current) {
                      setScrollWidth(tableWrapperRef.current.scrollWidth);
                    }
                  }, []);

                  // useEffect(()=>{
                  //   handleSearch(searchTerm)
                  // },[searchTerm])

                  console.log("###############",pageInfo)
                  console.log("dddddddddddddddddddddddddd",chargableData)
  return (
     <div className="mt-4">
    
          <div className="bg-white  flex flex-col w-full  shadow-2xl rounded-md">
    
            <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
              {/* <input
                type="text"
                placeholder="Search  plan"
                className="w-full sm:w-80 md:w-96 lg:w-[200px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                onChange={HandleChangeSearchTerm}
              /> */}
    <div></div>
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
                {/* Dropdown for selecting records */}
                {/* <select className="text-sm p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-auto">
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="30">30</option>
                </select> */}
    
                {/* Export Button */}
                {/* <button className="text-sm px-4 py-2 flex items-center gap-1 bg-gray-200 text-gray-500 rounded-md hover:shadow-xl transition-all w-full sm:w-auto"> */}
    
                  {/* <span className="font-bold"><BiExport size={15} /></span> */}
    
                  {/* Export */}
                {/* </button> */}
    
                {/* Add Product Button */}
    
    
                <button
                  onClick={() => setOpenAddMaintainaceplans(true)}
    
                  className="text-sm px-4 py-2 flex items-center gap-1 bg-primary text-white rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
                  <span className="font-bold"><IoMdAdd size={15} /></span>Add Chargable Plan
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
                                     {TECH_HEAD.map((head,index) => (
                                         <th key={head}  className="border-blue-gray-100 border-b p-4 ">
                                             <Typography variant="medium" color="black" className="text-sm font-medium leading-none">
                                                 {head}
                                             </Typography>
                                         </th>
                                     ))}
                                 </tr>
                             </thead>
                             {!chargableData&& fetchingData ? (
                            <MaintainaceSkeleton />
                        ) : (
                            <>
                                {chargableData?.length <= 0 && !fetchingData ? (
                                   <div className="w-[90vw] flex flex-col gap-2 items-center justify-center p-4">
    
      <img src={rajni} alt="Rajni Gif" className="w-auto max-h-96" />
    
     
    </div>
    
                                 
                                ) : (
                                    <tbody className="px-3 py-2">
                                        {chargableData&&
                                            chargableData?.map(({ id, plan_name, visit_area, visit_distance,amount,  gst_percentage,gst_amount, total_amount }, index) => {
                                                return (
                                                    <tr key={id} className="border-blue-gray-50  border-blue-gray-10 p-4 border-b  text-xs font-normal">
                                                        <td    onClick={() => {
        setSelectedPlan({
          id,
          plan_name,
          visit_area,
          visit_distance,
          amount,
          gst_percentage,
          gst_amount,
          total_amount,
        });
        // setIsModalOpen(true);
        console.log("Clicked row, opening modal");
      }} className="border-blue-gray-100 border-b p-4">{plan_name}</td>
                                                       
                                                        <td className="border-blue-gray-100 border-b p-4">{visit_area}</td>
                                                        <td className="border-blue-gray-100 border-b p-4">{amount}</td>
                                                        <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                        {visit_distance}
                                                        </td>
                                                        <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                        {gst_percentage}
                                                        </td>
                                                        <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                        {gst_amount}
                                                        </td>
                                                        <td className="border-blue-gray-100 border-b p-4" onClick={() => setCurrentclientId(id)}>
                                                        {total_amount}
                                                        </td>
                                                        <td className="relative border-blue-gray-100 border-b p-4">
                                                            <div className="flex justify-center gap-3">
    
                                                        <PencilSquareIcon 
                                                        
                                                        onClick={() => handleEditClick(id)}
    
                                                        className="h-4 w-4 text-gray-400 hover:bg-gray-200 cursor-pointer" /> 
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
            {/* <div className="w-full flex items-end justify-end">
              <Pagination currentPage={pageInfo.currentPage} totalPages={pageInfo.totalPages} />
            </div> */}
    
            {/* <MaintainaceCreate
              isOpen={openAddMaintainaceplan}
              setIsOpen={setOpenAddMaintainaceplans}
            /> */}
             {/* <MaintainanceEdit
          isOpen={openEditMaintainaceplan}
          setIsOpen={setOpenEditMaintainaceplan}
          maintainaceData={editMaintainaceData} // Pass the selected service data
        /> */}

        
    <ChargablePlanView
      isOpen={isModalOpen}
      setIsOpen={setIsModalOpen}
      data={selectedPlan}
    />
    <ChargableCreate 
    isOpen={openAddMaintainaceplan}
    setIsOpen={setOpenAddMaintainaceplans}
    />
      <ChargablePlanEdit
    isOpen={openEditPlan}
    setIsOpen={setOpenEditPlan}
    planId={editPlanId}
    />
      
      
    
    
          </div>
        </div>
   
  )
}

export default ChargablePlanlist
