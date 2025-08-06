import { useCallback, useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import { ArrowDownTrayIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Card, CardHeader, Typography, Button, CardBody, CardFooter, IconButton, Input, Switch } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import { IoIosAddCircleOutline, IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import { EyeIcon } from "lucide-react";
// import ProductSkeleton from "./Loaders/ProductSkeleton";

import Pagination from "../UiComponents/Pagination";
import pro from "../../assets/product-image.jpg";
import PredefinedIssueAdd from "./Predefinedissueadd";
import IssueSkeleton from "./Loaders/IssueSkeleton";
import { useDispatch, useSelector } from "react-redux";
import { setPreDefinedData } from "../../store/predefinedIssueSlice/preDefinedIssueSlice";
import { getAllIssuesAPI } from "../../api_services/issueService";
import { baseUrl, fielUrl } from "../../config/url";
import { HiDotsVertical } from "react-icons/hi";
import AssignPrinter from "./Form/AssignPrinter";
import NoDataFound from "../UiComponents/NoDataFound";
import CreateNewFlow from "./CreateNewFlow";
import Loader from "../UiComponents/Loader"

const TECH_HEAD = ["flowchart Code", "Issue Name", "Purpose", "Action"];




export function PredefinedIssue() {
    const navigate=useNavigate()
    const topScrollRef = useRef(null);
    const bottomScrollRef = useRef(null);
    const tableWrapperRef = useRef(null);
    const [scrollWidth, setScrollWidth] = useState("100%");

    const dispatch = useDispatch();
    const debounceRef = useRef();

    const predefinedIssues = useSelector((state) => state.preDefinedIssues.data);

    const [fetchingData, setFetchingData] = useState(false);

    const [showDivIndex, setShowDivIndex] = useState(null); // Track active dropdown
    const divRef = useRef(null);
    const [currentIssue, setCurrentIssue] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
    const [searchTerm, setSearchTerm] = useState(""); // State for search term
    const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;
    const[flowChart,setFlowChart]=useState(null);
    const[openNewFlowModal,setOpenNewFlowModal] = useState(false)
        
const[customEntry,setCustomEntry]=useState(null)

    
 const handleSearch = useCallback((query) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    
    debounceRef.current = setTimeout(() => {
        // ✅ Call API here
        getAllIssuesAPI(query).then((res) => {
            console.log("RESP", res.data);
            dispatch(setPreDefinedData({data: res.data}));
        });
    }, 500);
}, []);

const handleChangeSearchTerm = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
};
    const fetchAllIssues = async () => {
        setFetchingData(prev=>!prev);
        const response = await getAllIssuesAPI();
        if (response.status == 200) {
        setFlowChart(response.data);

            dispatch(setPreDefinedData({ data: response.data }));
        }
        setFetchingData(prev=>!prev);
    };

    const handleLog = (index) => {
        setShowDivIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (divRef.current && !divRef.current.contains(event.target)) {
                setShowDivIndex(null);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        fetchAllIssues();
    }, [openNewFlowModal]);
    useEffect(() => {
        handleSearch(searchTerm);
    }, [searchTerm, handleSearch]);

      useEffect(() => {
                    if (tableWrapperRef.current) {
                      setScrollWidth(tableWrapperRef.current.scrollWidth);
                    }
                  }, []);

// importnat useState are here *************
const handleButtonClick = (id) => {
  navigate(`/issue/viewflow/${id}`); // Replace with your actual path
};
const handleModalOpen=()=>{
  setOpenNewFlowModal((prev)=>!prev);
}



    return (

         <div className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4">
            <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                {/* <input
                    type="text"
                    placeholder="Search Issue"
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                    onChange={handleChangeSearchTerm} // Call the function to handle search term change

                /> */}
                <div> </div>

                <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                    {/* Dropdown for selecting records */}
                    <select className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto" onClick={(e)=>setCustomEntry(e.target.value)}>
                        <option value="1">1</option>
                         <option value="5">5</option>
                        <option value="10">10</option>

                        <option value="20">20</option>
                        <option value="30">30</option>
                    </select>

                    {/* Export Button */}
                    <button className="flex w-full items-center gap-1 rounded-md bg-gray-200 px-4 py-2 text-sm text-gray-500 transition-all hover:shadow-xl sm:w-auto">
                        <span className="font-bold">
                            <BiExport size={15} />
                        </span>
                        Export
                    </button>

                    {/* Add Technician Button */}
                    <button
                        className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                        onClick={() => {
                            handleModalOpen()
                        }}
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add New Flow
                    </button>
                </div>
            </div>
            <hr className="mx-2" />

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
  {
    fetchingData? (<Loader/>):
 <div ref={tableWrapperRef}> 

                <table className=" table-auto w-full min-w-max  text-left">
    <thead>
        <tr>
            {TECH_HEAD.map((head) => (
                <th key={head} className="border-blue-gray-100 border-b p-4">
                    <Typography
                        variant="medium"
                        color="black"
                        className="text-sm font-medium leading-none"
                    >
                        {head}
                    </Typography>
                </th>
            ))}
        </tr>
    </thead>

    {!flowChart && flowChart ? (
        <TechnicianSkeleton />
    ) : flowChart?.length <= 0 && !flowChart ? (
        <tbody>
            <tr>
                <td
                    colSpan={TECH_HEAD.length}
                    className="py-10 text-center text-gray-500"
                >
                    <NoDataFound />
                </td>
            </tr>
        </tbody>
    ) : (
        <tbody>
            {flowChart?.map(
                (
                    { 
                        id,
                        flowchart_code,
                        purpose,
                        title,
                    },
                    index
                ) => {
                     

                    return (
                        <tr
                            key={index}
                            className="border-blue-gray-50 border-b text-xs font-normal "
                        >
                            <td className="py-2 pl-4  max-w-[100px]">{flowchart_code}</td>
                            <td className="py-2 pl-4  max-w-[100px]">{title}</td>
                            <td className="py-2 pl-4 max-w-[100px] mr-3 ">{purpose}</td>
                             

                            
                         
                               <td className="py-2 pl-4 max-w-[100px]">
                                   <button type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" onClick={()=>handleButtonClick(id)} >View</button>



                               </td>
                            
                        </tr>
                    );
                }
            )}
        </tbody>
    )}
</table>

                </div>
}
                </div>




            </div>

            <div className="flex w-full items-end justify-end">
                <Pagination
                    currentPage={pageInfo.currentPage}
                    totalPages={pageInfo.totalPages}
                    onPageChange={(page) =>
           setPageInfo((prev) => ({ ...prev, currentPage: page }))
}
                />
            </div>
            <CreateNewFlow
                isOpen={openNewFlowModal}
                setIsOpen={setOpenNewFlowModal}
            />

             {/* <SlidingTechnicianEdit
                isOpen={openEditTechnician}
                setIsOpen={setOpenEditTechnician}
                currentTechnicianId={currentTechnicianId} 
                setCurrentTechnicianId={setCurrentTechnicianId}   
            /> */}
        </div>
    );
}

export default PredefinedIssue;
