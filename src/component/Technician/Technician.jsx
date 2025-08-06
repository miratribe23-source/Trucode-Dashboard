import { useCallback, useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon,  } from "@heroicons/react/24/solid";
import { Typography, } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import { MdSchedule } from "react-icons/md";
import { BiExport } from "react-icons/bi";
import TechnicianSkeleton from "./Loaders/TechnicianSkeleton";
import Pagination from "../UiComponents/Pagination";
import SlidingTechnicianAdd from "./SlidingTechnicianAdd";
import { getAllTechnicianAPI } from "../../api_services/technicianService";
import { useDispatch, useSelector } from "react-redux";
import { setTechniciansData } from "../../store/technicianSlices/technicianSlice";
import SlidingTechnicianEdit from "./SlidingTechnicianEdit";
import NoDataFound from "../UiComponents/NoDataFound";
import { Link } from "react-router-dom";
const TECH_HEAD = ["Full Name", "Email", "Mobile","District", "Pin Code",  "Action"];

const TABLE_ROWS = [
    { name: "John Snow", email: "tej@gmail.com", mobile: 2342432434, status: "Assigned", pincode: 1213, appAccess: true },
    { name: "Arya Stark", email: "arya@gmail.com", mobile: 9876543210, status: "Not Assigned", pincode: 4312, appAccess: false },
    { name: "Sansa Stark", email: "sansa@gmail.com", mobile: 7654321098, status: "Assigned", pincode: 7890, appAccess: true },
    { name: "Tyrion Lannister", email: "tyrion@gmail.com", mobile: 8765432109, status: "Not Assigned", pincode: 5678, appAccess: false },
    { name: "Jaime Lannister", email: "jaime@gmail.com", mobile: 5432109876, status: "Assigned", pincode: 3456, appAccess: true },
    { name: "Bran Stark", email: "bran@gmail.com", mobile: 4321098765, status: "Not Assigned", pincode: 2345, appAccess: false },
    { name: "Daenerys Targaryen", email: "dany@gmail.com", mobile: 3210987654, status: "Assigned", pincode: 1234, appAccess: true },
    { name: "Cersei Lannister", email: "cersei@gmail.com", mobile: 2109876543, status: "Not Assigned", pincode: 8901, appAccess: false },
    { name: "Jon Snow", email: "jon@gmail.com", mobile: 1098765432, status: "Assigned", pincode: 6789, appAccess: true },
    { name: "Robb Stark", email: "robb@gmail.com", mobile: 987654321, status: "Not Assigned", pincode: 4567, appAccess: false },
];

const ITEMS_PER_PAGE = 8;

export function Technician() {

     const topScrollRef = useRef(null);
    const bottomScrollRef = useRef(null);
    const tableWrapperRef = useRef(null);
    const [scrollWidth, setScrollWidth] = useState("100%");
  

    const dispatch = useDispatch();
    const technicianData = useSelector((state) => state.technicians.data);
      const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;
    
            const[customEntry,setCustomEntry]=useState(null)

    const [fetchingData, setFetchingData] = useState(false);
    const [currentTechnicianId, setCurrentTechnicianId] = useState();
    const debounceRef = useRef();
    const [openAddTechnician, setOpenAddTechnician] = useState(null);
    const [openEditTechnician, setOpenEditTechnician] = useState(null); 
    const [searchTerm, setSearchTerm] = useState(""); // State for search term
    




    // const handleSearch = useCallback((query) => {
    //     if (debounceRef.current) clearTimeout(debounceRef.current);
        
    //     debounceRef.current = setTimeout(() => {
    //         // ✅ Call API here
    //         getAllTechnicianAPI(query).then((res) => {
    //             console.log("RESP of search technician--->", res);
    //             dispatch(setTechniciansData({data: res.data}));
    //         });
    //     }, 500);
    // }, []);
    const handleChangeSearchTerm = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
    };
    const fetchAllTechnicians = async () => {
        setFetchingData(true);
        const response = await getAllTechnicianAPI(customEntry,pageInfo,searchTerm);
        if (response.status == 200) {
            setPageInfo({currentPage:response.data.current_page,totalPages:response.data.last_page})
            dispatch(setTechniciansData({ data: response.data.data }));
        }
        setFetchingData(false);
    };
    useEffect(() => {
        fetchAllTechnicians();
    }, [openAddTechnician, openEditTechnician,customEntry,pageInfo.currentPage,searchTerm  ]);

    // useEffect(() => {
    //     handleSearch(searchTerm);
    // }, [searchTerm, handleSearch]);
    
    useEffect(() => {
        if (tableWrapperRef.current) {
          setScrollWidth(tableWrapperRef.current.scrollWidth);
        }
      }, []);
    return (
        <div className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4">
            <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                <input
                    type="text"
                    placeholder="Search Technician"
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                    onChange={handleChangeSearchTerm} // Call the function to handle search term change

                />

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
                    <Link to={"/viewTechnicianSchedules"}>
  <button className="flex w-full items-center gap-1 rounded-md bg-gray-200 px-4 py-2 text-sm text-gray-500 transition-all hover:shadow-xl sm:w-auto">
    <span className="font-bold">
      <MdSchedule size={15} />
    </span>
    View Schedule
  </button>
</Link>



                    {/* Add Technician Button */}
                    <button
                        className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                        onClick={() => {
                            setOpenAddTechnician(true);
                        }}
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add Technician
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
 <div ref={tableWrapperRef}> 

                <table className="w-full min-w-max table-auto text-left">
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

    {!technicianData && fetchingData ? (
        <TechnicianSkeleton />
    ) : technicianData?.length <= 0 && !fetchingData ? (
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
            {technicianData?.map(
                (
                    {
                        id,
                        full_name,
                        email,
                        mobile_number,
                        status,
                        district,
                        technicians_area_pin_code,
                        appAccess,
                    },
                    index
                ) => {
                    const isLast = index === technicianData.length - 1;
                    const classes = isLast
                        ? "p-4"
                        : "p-4 border-b border-blue-gray-50";

                    return (
                        <tr
                            key={index}
                            className="border-blue-gray-50 border-b text-xs font-normal"
                        >
                            <td className="py-2 pl-4">{full_name}</td>
                            <td className="py-2 pl-4">{email}</td>
                            <td className="py-2 pl-4">{mobile_number}</td>
                            <td className="py-2 pl-4">{district}</td>
                            <td className="py-2 pl-4">
                                {technicians_area_pin_code}
                            </td>
                            <td className="relative py-2 pl-4">
                                <button
                                    onClick={() => {
                                        setCurrentTechnicianId(id);
                                        setOpenEditTechnician(true);
                                    }}
                                    className="rounded-full p-2 transition hover:bg-gray-200"
                                >
                                    <PencilSquareIcon className="h-4 w-4 text-gray-500" />
                                </button>
                            </td>
                        </tr>
                    );
                }
            )}
        </tbody>
    )}
</table>

                </div>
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
            <SlidingTechnicianAdd
                isOpen={openAddTechnician}
                setIsOpen={setOpenAddTechnician}
            />
             <SlidingTechnicianEdit
                isOpen={openEditTechnician}
                setIsOpen={setOpenEditTechnician}
                currentTechnicianId={currentTechnicianId} 
                setCurrentTechnicianId={setCurrentTechnicianId}   
            />
        </div>
    );
}

export default Technician;
