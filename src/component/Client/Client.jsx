import { useCallback, useEffect, useRef, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import { fetchClientData } from "../../api_services/clientServices";
import { setClientData } from "../../store/clientSlice/clientSlice";
import { ArrowDownTrayIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Card, CardHeader, Typography, Button, CardBody, CardFooter, IconButton, Input, Switch } from "@material-tailwind/react";
import { Link, useNavigate } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import pro from "../../assets/product-image.jpg";
import ClientSkeleton from "./Loaders/ClientSkeleton";
import { EyeIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Clientadd from "./Clientadd";
import ClientEdit from "./Clientedit";
import AddBranches from "./AddBranches";
import { HiDotsVertical } from "react-icons/hi";
import debounce from "lodash.debounce"; // Import debounce
import noData from "../../assets/nodata.png";

const TECH_HEAD = ["Client Code", "Client Name", "Point of Contact", "Mobile No", "Branchs", "Action"];

const ITEMS_PER_PAGE = 8;
const TABLE_ROWS = [{}];

export default function Client() {

     const topScrollRef = useRef(null);
        const bottomScrollRef = useRef(null);
        const tableWrapperRef = useRef(null);
        const [scrollWidth, setScrollWidth] = useState("100%");
        const [currentPage, setCurrentPage] = useState(null);
        const[customEntry,setCustomEntry]=useState(null)


    const navigate = useNavigate();
    const dispatch = useDispatch();

    const clientList = useSelector((state) => state.clients?.data?.data);
        const clientData = useSelector((state) => state.clients?.data);

    
    const [fetchingData, setFetchingData] = useState(false);
    const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
    const [clientInfo, setClientInfo] = useState([]);
    const [showDivIndex, setShowDivIndex] = useState(null); // Track active dropdown
    const divRef = useRef(null);
    const debounceRef = useRef();

    const [openAddclient, setOpenAddclient] = useState(false); // To open Add Modal
    const [openEditclient, setOpenEditclient] = useState(false); // To open Edit Modal
    const [currentclientId, setCurrentclientId] = useState(null); // For editing
    const [openAddBranches, setOpenAddBranches] = useState(false); // For add branches
    const [fetchAgainClient,setFetchAgainClient]=useState(false);//fetch again when clinet is edited to store latest info of him

    const [searchTerm, setSearchTerm] = useState(""); // State for search term

    // Calculate total pages

    const handleLog = (index) => {
        setShowDivIndex((prevIndex) => (prevIndex === index ? null : index));
    };


    const handleSearch = useCallback((query) => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        
        debounceRef.current = setTimeout(() => {
            // ✅ Call API here
            fetchClientData(query).then((res) => {
                dispatch(setClientData(res.data));
            });
        }, 500);
    }, []);
    
   
    const handleChangeSearchTerm = (event) => {
        const value = event.target.value;
        setSearchTerm(value);
    };
    const handleChangeCustomEntry=(val) =>{
        setCustomEntry(val)

    }
  
    useEffect(() => {
        const fetchData = async () => {
            try {
                setFetchingData(true);
                const clientResp = await fetchClientData(currentPage,searchTerm,customEntry);
                if (!clientResp || !clientResp.data) {
                    console.error("fetchClientData returned undefined or invalid data.");
                    return;
                }
                setClientInfo(clientResp?.data?.data); // Updating local state
                dispatch(setClientData(clientResp?.data)); // Dispatch to Redux
                setFetchingData(false);
            } catch (error) {
                console.error("Error fetching AMC table data:", error);
            }
        };

        fetchData();
    }, [openAddclient, openEditclient, openAddBranches,currentPage,searchTerm,customEntry]);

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
                    placeholder="Search Client"
                    value={searchTerm} // Bind the input field to the search term state
                    onChange={handleChangeSearchTerm} // Call the function to handle search term change
                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                />

                <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                    
                    {/* Dropdown for selecting records */}
                    <select
  className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-auto"
  onChange={(e) => handleChangeCustomEntry(e.target.value)}
>
  <option value="5">5</option>
  <option value="10">10</option>

  <option value="20">20</option>
  <option value="30">30</option>
</select>

                    {/* Add Product Button */}
                    <button
                        className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                        onClick={() => navigate("/clientadd")} // Open Add Modal
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add Client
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
    {!clientList && fetchingData ? (
  <ClientSkeleton />
) : clientList?.length <= 0 && !fetchingData ? (
  <div className="w-[90vw] flex flex-col gap-2 items-center justify-center p-4">
    <img src={noData} alt="noData" className="w-auto max-h-96" />
    <p className="text-gray-500 text-sm">No client data available</p>
  </div>
) : (
  <table className="w-full min-w-max table-auto text-left">
    <thead>
      <tr>
        {TECH_HEAD.map((head) => (
          <th key={head} className="border-blue-gray-100 border-b p-4">
            <Typography variant="medium" color="black" className="text-sm font-medium leading-none">
              {head}
            </Typography>
          </th>
        ))}
      </tr>
    </thead>
    <tbody className="px-3 py-2">
      {clientList?.map(({ id, client_name, poc_name, poc_mobile_number, branches }, index) => (
        <tr key={id} className="border-blue-gray-50 border-blue-gray-10 p-4 border-b text-xs font-normal">
          <td className="border-blue-gray-100 border-b p-4">{id}</td>
          <td
            onClick={() => navigate(`/Viewclient/${id}`)}
            className="border-blue-gray-100 border-b p-4 cursor-pointer"
          >
            {client_name}
          </td>
          <td className="border-blue-gray-100 border-b p-4">{poc_name}</td>
          <td className="border-blue-gray-100 border-b p-4">{poc_mobile_number}</td>
          <td
            className="border-blue-gray-100 border-b p-4"
          >
            {branches.length} Branches
          </td>
          <td className="relative border-blue-gray-100 border-b p-4">
            <HiDotsVertical
              className="cursor-pointer text-gray-600"
              onClick={() => handleLog(index)}
            />
            {showDivIndex === index && (
              <div
                ref={divRef}
                className="absolute right-5 top-0 z-50 mt-2 w-[160px] rounded-md bg-white p-2 shadow-xl"
              >
                <button
                  onClick={() => navigate(`/client/edit/${id}`)}
                  // navigate(`/Viewclient/${client_id}/add/branch/${client_id}`);
                  className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm text-gray-700 w-full"
                >
                  <PencilSquareIcon className="h-4 w-4 text-gray-400" /> Edit Client
                </button>
                <button
                  onClick={() => {
                    setCurrentclientId(id);
                    setOpenAddBranches(true);
                    navigate(`/Viewclient/${id}/add/branch/${id}`);
                  }}
                  className="flex cursor-pointer items-center justify-center gap-2 rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 w-full"
                >
                  Add Branch
                </button>
              </div>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
)}

                
            </div>
            </div>
            </div>

            <div className="flex w-full items-end justify-end">
                <Pagination currentPage={currentPage} totalPages={clientData?.last_page} 
                          onPageChange={(page) => setCurrentPage(page)}
                />
            </div>

            <Clientadd isOpen={openAddclient} setIsOpen={setOpenAddclient} />
            <ClientEdit
                isOpen={openEditclient}
                setIsOpen={setOpenEditclient}
                currentclientId={currentclientId}
                setCurrentclientId={setCurrentclientId}
                
            />
            <AddBranches
                isOpen={openAddBranches}
                setIsOpen={setOpenAddBranches}
                currentclientId={currentclientId}
            />
        </div>
    );
}

