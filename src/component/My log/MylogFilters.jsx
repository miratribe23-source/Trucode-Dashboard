// import React from 'react'

// const MylogFilters = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default MylogFilters

import React, { useEffect, useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";
import { fetchClientData } from "../../api_services/clientServices";
import { setClientData } from "../../store/clientSlice/clientSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllTechnicianAPI } from "../../api_services/technicianService";
import { setTechniciansData } from "../../store/technicianSlices/technicianSlice";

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



const getValidMonths = () => {
    const currentMonthIndex = new Date().getMonth(); // 0 = Jan, 11 = Dec
    const allMonths = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return allMonths.slice(0, currentMonthIndex + 1);
  };
  




const MylogFilters = () => {
    const dispatch = useDispatch();
    const clientData = useSelector((state) => state.clients?.data);
    const technicians = useSelector((state) => state.technicians.data);
    const [amcStatus, setAmcStatus] = useState("");
    const [ticketStatus, setTicketStatus] = useState("");
    const [date, setDate] = useState("");
    const [customDate, setCustomDate] = useState("");
    const [assign, setAssign] = useState("");
    const [serviceType, setServiceType] = useState("");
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

    const fetchAllTechnicians = async () => {
        const response = await getAllTechnicianAPI();
        if (response.status == 200) {
            dispatch(setTechniciansData({ data: response.data }));
        }
    };

    useEffect(() => {
        fetchAllTechnicians();
        fetchClient();
    }, []);

    return (
        <div className="flex w-full flex-col items-start gap-y-4 px-4 py-6 sm:gap-x-6 ">
            <p className="xs:text-xl text-lg font-normal sm:text-xl">Filters</p>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <Dropdown
                    label="Date"
                    options={["Today", "Yesterday","Custom Date"]}
                    selected={date}
                    setSelected={setDate}
                />
                <Dropdown
                    label="Month"
                    options={getValidMonths()}
                    selected={ticketStatus}
                    setSelected={setTicketStatus}
                />
                  <ClientDropDown
                    label="Select Client"
                    options={clientData}
                />
                <TechnicianDropDown
                    label="Select Support"
                    options={technicians}
                />
                 <Dropdown
                    label="AMC Status"
                    options={["Active", "Inactive"]}
                    selected={amcStatus}
                    setSelected={setAmcStatus}
                />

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

export default MylogFilters;



