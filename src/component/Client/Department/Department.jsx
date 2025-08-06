import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import DepartmentAdd from "./DepartmentAdd";
import { Typography } from "@material-tailwind/react";
import { IoMdAdd } from "react-icons/io";
import {
    getAllDepartmentsAPI,
    getBranchWiseDepartments,
    getClientWiseBranchesAndDepartments,
    getCurrentDepartmentAPI,
} from "../../../api_services/departmentService";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import DepartmentEdit from "./DepartmentEdit";
import Pagination from "../../UiComponents/Pagination";
import ViewPrinters from "../Printer/ViewPrinters";
import PrinterAdd from "../Printer/PrinterAdd";
const DEPT_HEAD = ["Branch", "Department Name", "POC Name", "POC Number", "POC Email", "Action"];

const Department = ({ branchId ,fetchDept }) => {
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const client_id = location?.pathname?.split("/")[2];
    const [editDepartmentForm, setEditDepartmentForm] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0); //this is for the active tab
    const [printerForm, setOpenPrinterForm] = useState(false);
    const [deploading, setDepLoading] = useState(false);
    const [currentDepartmentId, setCurrentDepartmentId] = useState(null); // For editing
    const [currentDepartment, setCurrentDepartment] = useState(null); // For editing
    const [branchDepartments, setBranchDepartments] = useState();
    const [fetchProductsAgain,setFetchProductsAgain]=useState(false);
    
    const [refresh,setRefresh] = useState(false)


    const getCurrentDepartment = async (currentDepartmentId) => {
        try {
            let id = currentDepartmentId;
            const response = await getCurrentDepartmentAPI(id);
            setCurrentDepartment(response?.data);
            console.log("Response of current dept-->", response?.data);
        } catch (err) {}
    };


    const fetchBranchWiseDepartment = async (branchId) => {
        setLoading(true);
        try {
            let branch_id = branchId;
            const response = await getBranchWiseDepartments(branch_id);
            setBranchDepartments(response?.data?.department);
            if (response?.data?.department?.length > 0) {
                setCurrentDepartmentId(response?.data?.department[0]?.id);
                // console.log("Response of fetch branch", response?.data?.department);
            } else {
                setCurrentDepartmentId(null);
            }
            setLoading(false);
        } catch (err) {}
    };

    useEffect(() => {
        setDepLoading(true);
        if (currentDepartmentId) {
            getCurrentDepartment(currentDepartmentId);
        }else{
            setCurrentDepartment(null);

        }
        setDepLoading(false);
    }, [currentDepartmentId,fetchDept]);
    useEffect(() => {
        setCurrentDepartmentId(null);

        if (branchId) {setBranchDepartments(null);
            setCurrentDepartmentId(null);            fetchBranchWiseDepartment(branchId);
        }else{
            setBranchDepartments(null);
            setCurrentDepartmentId(null);

        }
    }, [branchId,fetchDept]);
    return (
        <div className="w-full  ">
            {/* Search and Controls */}

            <ul className="-mb-px flex flex-wrap border-gray-200 text-center text-sm font-medium text-gray-500 dark:border-gray-700 dark:text-gray-400">
                {branchDepartments && branchDepartments.length > 0 ? (
                    branchDepartments.map((dept, index) => (
                        <li
                            className="me-2"
                            key={index}
                        >
                            <button
                                onClick={() => {
                                    setCurrentDepartmentId(dept.id);
                                    setActiveIndex(index); // setActiveIndex(index);
                                }}
                                className={`text-md inline-block rounded-t-lg border-b-2 px-4 pb-2 font-semibold ${
                                    activeIndex === index
                                        ? "dark:text-primary-500 dark:border-primary-500 border-primary text-primary"
                                        : "border-transparent hover:border-gray-300 hover:text-gray-600 dark:hover:text-gray-300"
                                }`}
                            >
                                {dept.department_name}
                            </button>
                        </li>
                    ))
                ) : (
                    <>
                        {loading ? (
                            <h2 className="py-2 pl-4 text-lg font-normal text-black">Fetching Data...</h2>
                        ) : (
                            <h2 className="py-2 pl-4 text-lg font-normal text-black">No Department Added</h2>
                        )}
                    </>
                )}
            </ul>

            <hr className="mx-2" />
            {!deploading && currentDepartment && branchDepartments && branchDepartments.length > 0 && (
                <div className="mt-3 flex flex-col gap-2">
                    <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary">
                        <p className="p-1 px-8 text-xs font-semibold text-white">DEPARTMENT POINT OF CONTACT</p>
                    </div>
                    <div className="relative flex flex-row items-start gap-2 px-8">
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal text-gray-500">NAME</h2>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal">{currentDepartment.dpoc_name}</h2>
                        </div>
                    </div>
                    <div className="relative flex flex-row items-start gap-2 px-8">
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal text-gray-500">EMAIL</h2>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal">{currentDepartment.dpoc_email}</h2>
                        </div>
                    </div>
                    <div className="relative flex flex-row items-start gap-2 px-8 pb-2">
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal text-gray-500">MOBILE</h2>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className="px-4 text-xs font-normal">{currentDepartment.dpoc_mobile_number}</h2>
                        </div>
                    </div>
                </div>
            )}

            {printerForm && (
                <PrinterAdd
                    printerForm={printerForm}
                    setOpenPrinterForm={setOpenPrinterForm}
                   setFetchProductsAgain={setFetchProductsAgain}
                    
                />
            )}
            <div className="my-3 flex flex-row items-center justify-between pr-4">
                <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary">
                    <p className="p-1 px-8 text-xs font-semibold text-white">PRINTER</p>
                </div>
                <button
                    onClick={() => {
                        setOpenPrinterForm(true);
                    }}
                    className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                >
                    <span className="font-bold">
                        <IoMdAdd size={15} />
                    </span>
                    Add Printer
                </button>
            </div>
            <ViewPrinters currentDepartmentId={currentDepartmentId} branchId={branchId} setFetchProductsAgain={setFetchProductsAgain} fetchProductsAgain={fetchProductsAgain} />

            {/* <DepartmentEdit
                isOpen={editDepartmentForm}
                setIsOpen={setEditDepartmentForm}
                currentDepartmentId={currentDepartmentId}
                setCurrentDepartmentId={setCurrentDepartmentId}
                selectedDept={selectedDept}
                client_id={client_id}
            /> */}
        </div>
    );
};

export default Department;
