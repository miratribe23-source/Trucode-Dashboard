import React, { useEffect, useState } from "react";
import {
    Card,
    CardBody,
    CardHeader,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@material-tailwind/react";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { EyeIcon } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Pagination from "../UiComponents/Pagination";
import { IoMdAdd } from "react-icons/io";
import Department from "./Department/Department";
const PRINT_HEAD = ["Client Name", "Branch Name", "Department Name", "Point of Contact", "Mobile No", "Email Id", "Action"];
const TECH_HEAD = ["Client Code", "Client Name", "Point of Contact", "Mobile No", "Branch Name", "Action"];
import { getCurrentClientAPI } from "../../api_services/clientServices";
import PrinterAdd from "./Printer/PrinterAdd";
import ClientDetails from "./ClientDetails";
import ViewPrinters from "./Printer/ViewPrinters";
import { getClientBranchList, getClientsAllBranches } from "../../api_services/branchServies";
import { getClientBranchesAPI } from "../../api_services/departmentService";
import DepartmentAdd from "./Department/DepartmentAdd";
import AddBranches from "./AddBranches";
import EditBranch from "./EditBranches";
import { useSelector } from "react-redux";
// Table Data
const TABLE_ROWS = [
    {
        clientCode: "C001",
        createdAt: "2024-03-01",
        machineType: "Laser Cutter",
        productTitle: "Precision Laser Pro 3000",
        productImage: "https://via.placeholder.com/50",
        technicalSpecification: "Power: 1500W, Speed: 12000 RPM, Voltage: 220V",
    },
    {
        clientCode: "C002",
        createdAt: "2024-02-28",
        machineType: "3D Printer",
        productTitle: "3D Print Master X",
        productImage: "https://via.placeholder.com/50",
        technicalSpecification: "Resolution: 50 microns, Filament: PLA, ABS",
    },
    {
        clientCode: "C003",
        createdAt: "2024-02-25",
        machineType: "CNC Router",
        productTitle: "CNC ProMax 5000",
        productImage: "https://via.placeholder.com/50",
        technicalSpecification: "Spindle Speed: 24000 RPM, Voltage: 220V",
    },
];

// Card Data

const ITEMS_PER_PAGE = 8;

const ViewClient = () => {
    const navigate=useNavigate();
    const [fetchClientAgain,setFetchAgainClient]=useState(false)
    const [openDepartmentForm, setOpenDepartmentForm] = useState(false);
    const [openEditBranch, setOpenEditBranch] = useState(false); //for edit the branch
    const [currentPage, setCurrentPage] = useState(1);
    const [printerForm, setOpenPrinterForm] = useState(false);
    const [clientBranches, setClientBranches] = useState();
    const [currentBranch, setCurrentBranch] = useState();
    const [activeIndex, setActiveIndex] = useState(0); //this is for the active tab
    const [loading, setLoading] = useState(false);
    const[fetchDept,setFetchDeptAgain]=useState(false);
    const [refresh, setRefresh] = useState(false); //this is used when edit branch is modifed then to show the latest data this usestate will be helpful
    const [openAddBranches, setOpenAddBranches] = useState(false); //for add branches

    const location = useLocation();
    const client_id = location?.pathname?.split("/")[2];
    const { fetchAgainClient } = location.state || {};
    const [branchId, setBranchId] = useState();
    const [clientInfo, setClientInfo] = useState(null);
    const status=useSelector((state)=>state.fetchClient?.data);
    console.log("your status is 00",status)

    // Calculate total pages
    const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

    // Get current page data
    const currentData = TABLE_ROWS.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

    const fetchDepartmentAndPrinterBranchWise = async (branch_id, client_id) => {
    };
    const fetchClientAllBranches = async () => {
      setLoading(true);
        try {
            const response = await getClientBranchesAPI(client_id); // Replace with your API
            setClientBranches(response.data.branches);
            if (response?.data?.branches?.length > 0) {
                setBranchId(response?.data?.branches[0]?.id);
                setCurrentBranch(response?.data?.branches[0]);
            }
            //   // console.log("branch list is here ",branches)
        } catch (error) {
            // console.log("errro while fetching branches ", error);
        }
        setLoading(false);

    };

    const fetchClientData = async () => {
        try {
            console.log("-----fetching again------")
            const clientResp = await getCurrentClientAPI(client_id);
            setClientInfo(clientResp.data);
        } catch (error) {
            // console.error("Error fetching client data:", error);
        }
    };

    useEffect(() => {
        if (!client_id) {
            // console.log("client_id is missing — skipping fetch");
            return;
        }

        fetchClientAllBranches();
        fetchClientData();
    }, [client_id,refresh]);

    

    return (
        <div className="w-full justify-between gap-6 py-6">
            <div className="flex w-full flex-col-reverse justify-between gap-6 py-6 xl:flex-row">
                {/* Left Column - Table */}
                {/* <div className="flex w-full flex-col gap-5 xl:w-[70%]">
                    <Department />
                    {printerForm && (
                        <PrinterAdd
                            printerForm={printerForm}
                            setOpenPrinterForm={setOpenPrinterForm}
                        />
                    )}
                    <ViewPrinters currentData={currentData} />
                </div> */}
               <div className="flex w-full flex-col gap-3 rounded-md bg-white shadow-2xl xl:w-[70%] ">
                    <div class="border-b border-gray-200 text-center text-sm font-medium text-gray-500 dark:border-gray-700 dark:text-gray-400">
                        <ul className="-mb-px w-full flex flex-wrap border-b border-gray-200 text-center text-sm font-medium text-gray-500 dark:border-gray-700 dark:text-gray-400">
                                                              

                            {clientBranches && clientBranches.length > 0 ?
                                
                                <> {clientBranches.map((branch, index) => (
                                    <li
                                        className="me-2"
                                        key={index}
                                    >
                                        <button
                                            onClick={() => {
                                                setActiveIndex(index);
                                                setBranchId(branch.id);
                                                setCurrentBranch(branch);

                                                fetchDepartmentAndPrinterBranchWise(branch.id, branch.client_id);
                                            }}
                                            className={`inline-block rounded-t-lg border-b-2 px-4 py-2 text-lg font-medium ${
                                                activeIndex === index
                                                    ? "dark:text-primary-500 dark:border-primary-500 border-primary text-primary"
                                                    : "border-transparent hover:border-gray-300 hover:text-gray-600 dark:hover:text-gray-300"
                                            }`}
                                        >
                                            {branch.branch_name}
                                        </button>
                                        
                                    </li>
                                   
                                    
                                ))}
                                <li className="flex items-center justify-center ml-auto mr-4">
                                <button
                        onClick={() => {
                          navigate(`/Viewclient/${client_id}/add/branch/${client_id}`);

                        //   setOpenAddBranches(true);
                        }}
                        className="flex w-full  my-auto items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                    >
                        <span className="font-bold">
                            <IoMdAdd size={15} />
                        </span>
                        Add Branch
                    </button>
                                </li>    </>  
                                                    : 

                                                    <>                {loading ? 'Fetching Branches' :   <div className="w-full flex flex-row items-center justify-between py-4 px-4">
                                                      <h2 className="text-md font-semibold ">No Branch Added</h2>
                                                      <button
                                                onClick={() => {
                                                   navigate(`/Viewclient/${client_id}/add/branch/${client_id}`);
                                                }}
                                                className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                                            >
                                                <span className="font-bold">
                                                    <IoMdAdd size={15} />
                                                </span>
                                                Add Branch
                                            </button>
                                                    </div>}
</> 
                              
                                }
                        </ul>
                    </div>
                    {currentBranch && (
                        <div className="flex flex-col gap-2 ">
                           <div className="flex flex-row items-center justify-between pr-4">
                        <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary">
                            <p className="p-1 px-8 text-xs font-semibold text-white">BRANCH DETAILS</p>
                        </div>
                  <Link to={`/update/branch/${currentBranch.id}`}>
                        <button
                         
                            className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                        >
                            <span className="font-bold">
                            <PencilSquareIcon className="h-4 w-4 text-white" />
                            </span>
                            Edit Branch
                        </button>
                        </Link>
                    </div>
                            
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal text-gray-500">ADDRESS</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal">{currentBranch.branch_address}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal text-gray-500">LATITUDE</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal">{currentBranch.latitude}</h2>
                                </div>
                            </div>
                            <div className="relative flex flex-row items-start gap-2 px-8 pb-2">
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal text-gray-500">LONGITUDE</h2>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <h2 className="px-4 text-xs font-normal">{currentBranch.longitude}</h2>
                                </div>
                            </div>
                        </div>
                    )}

{clientBranches && clientBranches.length > 0 &&   <div className="flex flex-row items-center justify-between pr-4  ">
                        <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary">
                            <p className="p-1 px-8 text-xs font-semibold text-white">DEPARTMENT</p>
                        </div>
                        <button
                            onClick={() => {
                                setOpenDepartmentForm(true);

                            }}
                            className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                        >
                            <span className="font-bold">
                                <IoMdAdd size={15} />
                            </span>
                            Add Department
                        </button>
                    </div>}
                    
                    {clientBranches && clientBranches.length > 0 && <Department branchId={branchId} fetchDept={fetchDept} />
                  }
                    
                </div>

                <DepartmentAdd
                    isOpen={openDepartmentForm}
                    setIsOpen={setOpenDepartmentForm}
                    setFetchDeptAgain={setFetchDeptAgain}
                />
                 {/* <AddBranches
                isOpen={openAddBranches}
                setIsOpen={setOpenAddBranches}
                currentclientId={client_id}
            /> */}
      {openEditBranch && (
                <EditBranch
                    isOpen={openEditBranch}
                    setIsOpen={setOpenEditBranch}
                    currentBranchId={branchId}
                    setRefresh={setRefresh}
                />
            )}
                {/* Right Column - Cards */}
                <div className="flex w-full xl:w-[30%] ">
                    <ClientDetails
                        clientInfo={clientInfo}
                        printerForm={printerForm}
                        setRefresh={setRefresh}
                        
                    />
                </div>
            </div>
        </div>
    );
};

export default ViewClient;
