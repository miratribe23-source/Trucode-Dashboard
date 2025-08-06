import { useEffect, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon,  } from "@heroicons/react/24/solid";
import { Typography, } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import TechnicianSkeleton from "./Loaders/SupportSkeleton";
import Pagination from "../UiComponents/Pagination";
import SlidingTechnicianAdd from "./SupportAdd";
import { getAllTechnicianAPI } from "../../api_services/technicianService";
import { useDispatch, useSelector } from "react-redux";
import { setTechniciansData } from "../../store/technicianSlices/technicianSlice";
import SlidingTechnicianEdit from "./SupportEdit";
import { setSupportData } from "../../store/supportSlice/supportSlice";
import { getAllSupportAPI } from "../../api_services/supportService";
import NoDataFound from "../UiComponents/NoDataFound";
const TECH_HEAD = ["Full Name", "Email", "Mobile","Action"];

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

export function Support() {
    const dispatch = useDispatch();
    const supportData = useSelector((state) => state.supports.data);
    const [currentPage, setCurrentPage] = useState(1);
    const [fetchingData, setFetchingData] = useState(false);
    const [currentSupportId, setCurrentSupportId] = useState();

    const [openAddSupport, setOpenAddSupport] = useState(null);
    const [openEditSupport, setOpenEditSupport] = useState(null); 
     const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:"",});;
     const [searchTerm, setSearchTerm] = useState(""); // State for search term
         
        
  const[customEntry,setCustomEntry]=useState(null)

    // Calculate total pages

    // Get current page data
    const currentData = TABLE_ROWS.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);
  const handleChangeSearchTerm = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
    };
    const fetchAllSupports = async () => {
        setFetchingData(true);
        const response = await getAllSupportAPI(customEntry,pageInfo,searchTerm);
        if (response.status == 200) {
            setPageInfo({currentPage:response.data.current_page,totalPages:response.data.last_page})
            dispatch(setSupportData({ data: response.data.data }));
        }
        setFetchingData(false);
    };
    useEffect(() => {
        fetchAllSupports();
    console.log("5555555555555,",pageInfo)

    }, [openAddSupport, openEditSupport, pageInfo.currentPage,customEntry,searchTerm]);
    return (
        <div className="flex w-full flex-col rounded-md bg-white shadow-2xl mt-4 ">
            <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6">
                <input
                    type="text"
                    placeholder="Search Support"
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                    onChange={handleChangeSearchTerm}
                />

                <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                    {/* Dropdown for selecting records */}
                    <select className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto" onChange={(e)=>setCustomEntry(e.target.value)}>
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
                            setOpenAddSupport(true);
                        }}
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add Support
                    </button>
                </div>
            </div>
            <hr className="mx-2" />

            <div className="mx-2 overflow-x-auto">
                <table className="w-full min-w-max table-auto text-left">
                    <thead>
                        <tr>
                            {TECH_HEAD.map((head) => (
                                <th
                                    key={head}
                                    className="border-blue-gray-100 border-b p-4"
                                >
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
                    {!supportData && fetchingData ? (
                        <TechnicianSkeleton />
                    ) : (
                        <>
                            {supportData?.length <= 0 && !fetchingData ? (
                                <NoDataFound />
                            ) : (
                                <tbody>
                                    {supportData &&
                                        supportData?.map(
                                            ({ id, call_support_name, email, mobile_number }, index) => {
                                                const isLast = index === currentData.length - 1;
                                                const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

                                                return (
                                                    <tr
                                                        key={index}
                                                        className="border-blue-gray-50 border-b text-xs font-normal"
                                                    >
                                                        <td className="py-2 pl-4">{call_support_name}</td>
                                                        <td className="py-2 pl-4">{email}</td>
                                                        <td className="py-2 pl-4">{mobile_number}</td>

                                                    

                                                        <td className="relative py-2 pl-4">
                                                            <button
                                                                // onClick={() => setOpenMenu(openMenu === index ? null : index)}
                                                                onClick={()=>{setCurrentSupportId(id);setOpenEditSupport(true)}}
                                                                className="rounded-full p-2 transition hover:bg-gray-200"
                                                            >
                                                                <PencilSquareIcon className="h-4 w-4 text-gray-500" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            },
                                        )}
                                </tbody>
                            )}
                        </>
                    )}
                </table>
            </div>
            <div className="flex w-full items-end justify-end">
                <Pagination
                    currentPage={pageInfo.currentPage}
                    totalPages={pageInfo.totalPages}
                    onPageChange={(page)=>{
                        setPageInfo((prev) => ({ ...prev, currentPage: page }))
                    }}
                />
            </div>
            <SlidingTechnicianAdd
                isOpen={openAddSupport}
                setIsOpen={setOpenAddSupport}
            />
             <SlidingTechnicianEdit
                isOpen={openEditSupport}
                setIsOpen={setOpenEditSupport}
                currentSupportId={currentSupportId} 
                setCurrentSupportId={setCurrentSupportId}   
            />
        </div>
    );
}

export default Support;
