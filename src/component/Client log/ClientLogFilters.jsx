 

import React, { useEffect, useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";
import { fetchClientData } from "../../api_services/clientServices";
import { setClientData } from "../../store/clientSlice/clientSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllTechnicianAPI } from "../../api_services/technicianService";
import { setTechniciansData } from "../../store/technicianSlices/technicianSlice";
import { getAllSupportAPI, getAllSupportForFilterAPI } from "../../api_services/supportService";
import { setSupportData } from "../../store/supportSlice/supportSlice";
import {  setClientFilter, setClientLogStatusFilter, setDateFilter, setFromDateToDateFilter, setMonthFilter, setSupportFilter } from "../../store/callLogSlice/callLogFilterSlice";
import { getAllClientLogStatus } from "../../api_services/clientLogService";
import { containsClass } from "@syncfusion/ej2-base";
import { setClientLogStatusData } from "../../store/callLogSlice/clientLogStatus";

const Dropdown = ({ label, options, selected, setSelected }) => {
    const [dropDownOpen, setIsDropDownOpen] = useState(false);

    return (
        <div className="relative w-64 text-gray-600">
            <label className="block text-sm text-gray-600">{label}</label>
            <button
                type="button"
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                onClick={() => setIsDropDownOpen(!dropDownOpen)}
            >
                {selected || `Select ${label}`}
                {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
            </button>
            {dropDownOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 150 }}
                    className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                >
                    {/* "Select <label>" option */}
          <div
            className="cursor-pointer px-3 py-2 text-sm text-gray-600 hover:bg-gray-100"
            onClick={() => {
              setSelected(null); // <--- Generic deselect
              setIsDropDownOpen(false);
            }}
          >
            Select {label}
          </div>


                    {options.map((option, index) => (
                        <div
                            key={index}
                            className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                            onClick={() => {
                                setSelected(option);
                                setIsDropDownOpen(false);
                            }}
                        >
                            {option}
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

const ClientDropDown = ({ label, options, selected, setSelected }) => {
    const [dropDownOpen, setIsDropDownOpen] = useState(false);
  
    return (
      <div className="relative w-64 text-gray-600">
        <label className="block text-sm text-gray-600">{label}</label>
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
          onClick={() => setIsDropDownOpen(!dropDownOpen)}
        >
          <span>
            {selected ? selected.client_name : "Select Client"}
          </span>
          {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
        </button>
  
        {dropDownOpen && options && (


          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 150 }}
            className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
          > 
          {/* This is your "Select Client" option */}
           <div
              className="cursor-pointer px-3 py-2 text-sm text-gray-600"
              onClick={() => {
              setIsDropDownOpen(false);
              setSelected(""); // or setSelected({ client_name: "Select Client" });
               }}
             >
            Select Client
          </div>

             {options.map((option, index) => (
  
    <div
      key={index}
      className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
      onClick={() => {
        setIsDropDownOpen(false);
        setSelected(option);
      }}
    >
      {option.client_name}
    </div>
  )
)}

          </motion.div>
        )}
      </div>
    );
  };
  


const getValidMonths = () => {
    const currentMonthIndex = new Date().getMonth(); // 0 = Jan, 11 = Dec
    const allMonths = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return allMonths.slice(0, currentMonthIndex + 1);
  };
  


const SupportDropDown = ({ options = [], label, selectedValue }) => {
    const [dropDownOpen, setIsDropDownOpen] = useState(false);
    const dispatch=useDispatch()
  
    return (
    //   <motion.div
    //     initial={{ opacity: 0, y: -10 }}
    //     animate={{ opacity: 1, y: 0 }}
    //     transition={{ type: "spring", stiffness: 150 }}
    //     className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
    //   >
    <div className="relative w-64 text-gray-600">
    <label className="block text-sm text-gray-600">{label}</label>
    <select
      className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
      value={selectedValue}
      onChange={(e) => {
        const selectedId = e.target.value;
        dispatch(setSupportFilter(selectedId));
        setIsDropDownOpen(false);
      }}
    >
      <option value="">Select Support</option>
      {options?.map((support) => (
        <option key={support.id} value={support.id}>
          {support.call_support_name}
        </option>
      ))}
    </select>
  </div>
  
    //   </motion.div> // ✅ proper closing tag
    );
  };
  


const ClientLogFilters = () => {
    const dispatch = useDispatch();
    const clientData = useSelector((state) => state.clients?.data?.data);
    const clientLogStatusList = useSelector((state) => state.clientLogStatus?.data);



    const technicians = useSelector((state) => state?.technicians?.data);
    const [amcStatus, setAmcStatus] = useState("");
    const [date, setDate] = useState("");
    const [isCustomDateModalOpen, setIsCustomDateModalOpen] = useState(false);
    const [customDateRange, setCustomDateRange] = useState({ start: "", end: "" });
    const [selectedSupport, setSelectedSupport] = useState("");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [selectedClient,setSelectedClient]=useState("")
    const [applyCustomDateFilter,setApplyCustomDateFilter]=useState(false)
    const [clientLogStatus,setClientLogStatus]=useState("");
    const [statusList,setStatusList]=useState();

    
  
    const supportList = useSelector((state) => state?.supports?.data?.data);

        
    const fetchClient = async () => {
        try {
            const clientResp = await fetchClientData();
            if (!clientResp || !clientResp.data) {
                console.error("fetchClientData returned undefined or invalid data.");
                return;
            }
            console.log("Data received:", clientResp.data);
            dispatch(setClientData(clientResp.data)); // Dispatch to Redux
            console.log("Dispatched setClientData!");
        } catch (error) {
            console.error("Error fetching AMC table data:", error);
        }
        console.log("Dispatching setClientData...");
    };
    const fetchAllClientLogStatus=async()=>{
      try {
        const response= await getAllClientLogStatus();
        console.log("bro client log status is here bro bro",response.data)
        setStatusList(response.data.statuses)
           dispatch( setClientLogStatusData(response.data.statuses))
      } catch (error) {
        console.log("error",error)
        
      }
    }

    const handleDateChange = (val) => {

    
        if (val === "custom date") {
            console.log("custom date is running..")
            setDate("custom date");
          setIsCustomDateModalOpen(true);
        }
        else{
             setDate(val);
            
             setCustomDateRange("")
             setApplyCustomDateFilter(false)

        }
      };
      

    const fetchAllSupports = async () => {
        const response = await getAllSupportForFilterAPI();
         
        if (response.status == 200) {
            dispatch(setSupportData({ data: response.data }));
        }
    };

    useEffect(() => {
        // fetchAllTechnicians();
        fetchAllSupports()
        fetchClient();
     fetchAllClientLogStatus();

        
    }, []);

    useEffect(()=>{

      console.log("bro custom is here",customDateRange)
    if (customDateRange.start && customDateRange.end && applyCustomDateFilter) {
      console.log("welcome here. iam dispatching. it into store")
        dispatch(setFromDateToDateFilter(customDateRange)); // this is for from date - to date filter
        setApplyCustomDateFilter(false)
    }
         
        dispatch(setMonthFilter(selectedMonth)); // this is for month 
        dispatch(setClientLogStatusFilter(clientLogStatus)); // this is for client log filter
        dispatch(setClientFilter(selectedClient.id)) // this is for client name filter 
        dispatch(setDateFilter(date)) //this is for date filter

    },[customDateRange,selectedMonth,amcStatus,selectedClient,applyCustomDateFilter,date,clientLogStatus])

    return (
        <div className="flex w-full flex-col items-start gap-y-4 px-4 py-6 sm:gap-x-6 ">
            <p className="xs:text-xl text-lg font-normal sm:text-xl">Filters</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
            {isCustomDateModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="rounded-lg bg-white p-6 w-[90%] max-w-md shadow-xl">
      <h2 className="text-xl font-semibold mb-4">Select Custom Date Range</h2>
      <div className="flex flex-col gap-4">
        <label>
          Start Date:
          <input
            type="date"
            className="w-full border rounded p-2"
            value={customDateRange.start}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setCustomDateRange(prev => ({ ...prev, start: e.target.value }))}
          />
        </label>
        <label>
          End Date:
          <input
            type="date"
            className="w-full border rounded p-2"
            value={customDateRange.end}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setCustomDateRange(prev => ({ ...prev, end: e.target.value }))}
          />
        </label>
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => setIsCustomDateModalOpen(false)}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              setIsCustomDateModalOpen(false);
              setApplyCustomDateFilter(true);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  </div>
)}

                <Dropdown
                    label="Date"
                    options={["today", "yesterday","custom date"]}
                    selected={date}
                    setSelected={handleDateChange}
                />
                <Dropdown
                label="Status"
                options={statusList}
                selected={clientLogStatus}
                setSelected={setClientLogStatus}
                />

                <Dropdown
                    label="Month"
                    options={getValidMonths()}
                    selected={selectedMonth}
                    setSelected={setSelectedMonth}
                />
                  <ClientDropDown
                    label="Select Client"
                    options={clientData}
                    selected={selectedClient}
                    setSelected={setSelectedClient}
                    
                />
                {/* <TechnicianDropDown
                    label="Select Support"
                    options={technicians}
                /> */}
                <SupportDropDown
                options={supportList}
                 label="Select Support"
                selected={selectedSupport}
                    onChange={(e) => setSelectedSupport(e.target.value)}
                    
                />
                 {/* <Dropdown
                    label="AMC Status"
                    options={["Active", "Expired"]}
                    selected={amcStatus}
                    setSelected={setAmcStatus}
                /> */}

                {/* <Dropdown
                    label="Year"
                    options={["2024", "2023", "2022"]}
                    selected={year}
                    setSelected={setYear}
                /> */}
                {/* <Dropdown
                    label="Select Priority"
                    options={["High", "Low", "Medium"]}
                    selected={priority}
                    setSelected={setPriority}
                /> */}
                {/* <Dropdown
                    label="Assign"
                    options={["Assigned", "Not Assigned"]}
                    selected={assign}
                    setSelected={setAssign}
                /> */}
                {/* <Dropdown
                    label="Service Type"
                    options={[
                        "Admin - Machine Repair",
                        "Sales - Machine Replace",
                        "Service Request - AMC",
                        "Service Request - Chargeable",
                        "Service Request - Breakdown",
                        "Service Request - Installation",
                    ]}
                    selected={serviceType}
                    setSelected={setServiceType}
                />
               */}
                
            </div>
        </div>
    );
};

export default ClientLogFilters;



