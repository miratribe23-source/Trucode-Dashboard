import React, { useEffect, useReducer, useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";

import { useDispatch, useSelector } from "react-redux";
import {
  setTicketStatus,
  setYear,
  setPriority,
  setClientId,
  setTechnicianId,
  setFilterServiceTypeId,
  setFilterSubServiceTypeId,
  // setSubServiceTypeId
} from "../../store/ticketSlice/ticketFilterSlice";

import {
    getClientNames,
  getPriorities,
  getServiceTypes,
  getTechnicians,
  getTicketStatuses,
} from "../../api_services/filteroption"; 

import dropdownReducer, { initialState } from "./TicketReducer";
import { setServiceTypeId } from "../../store/dashboardfilter/dashboardfilter";

const Dropdown = ({ label, options, selected, setSelected }) => {
  const [dropDownOpen, setIsDropDownOpen] = useState(false);
  const isCustom = label === "Technician" || label === "Client" || label === "Service-Type";

  return (
    <div className="relative w-64 text-gray-600">
    <label className="block text-sm text-gray-600">{label}</label>
    <button
      type="button"
      className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
      onClick={() => setIsDropDownOpen(!dropDownOpen)}
    >
     {selected
  ? typeof selected === "object"
    ? selected.full_name || selected.type_of_service || selected.client_name
    : selected
  : `Select ${label}`}

      {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
    </button>
    {dropDownOpen && (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 150 }}
        className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
      >
        <div
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onClick={() => {
                setSelected(null);
                setIsDropDownOpen(false);
              }}
            >
           Select {label}

            </div>
        {options &&
          options.map((option, index) => (
            <div
              key={index}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onClick={() => {
                setSelected(option);
                setIsDropDownOpen(false);
              }}
            >
           {typeof option === "object"
  ? option.full_name || option.type_of_service || option.client_name
  : option}

            </div>
          ))}
      </motion.div>
    )}
  </div>
  
  );
};



const TicketFilter = () => {
  const dispatchRedux = useDispatch();

  const [state, dispatch] = useReducer(dropdownReducer, initialState);
  const [ticketStatus, setTicketStatusLocal] = useState(null);
  const [year, setYearLocal] = useState(null);
  const [priority, setPriorityLocal] = useState(null);
  const [client, setClientLocal] = useState(null);
  const [technician, setTechnicianLocal] = useState(null);
  const [servicetype, setServicetype] = useState(null);
  const [subServicetype, setSubServicetype] = useState(null);
  const [subServiceOptions, setSubServiceOptions] = useState([]);
  const [fullServiceData, setFullServiceData] = useState([]);
  // importing full useSelector all filters 
  const ticketStausFromStore=useSelector((state)=>state.ticketFilter.ticket_status);
  const ticketYearFromStore=useSelector((state)=>state.ticketFilter.year);
  const ticketPriorityFromStore=useSelector((state)=>state.ticketFilter.priority)
  const ticketAmcStatusFromStore=useSelector((state)=>state.ticketFilter.amc_status)
  const ticketClientFromStore=useSelector((state)=>state.ticketFilter.client_id)
  const ticketTechnicianIdFromStore=useSelector((state)=>state.ticketFilter.technician_id)
  const ticketServiceTypeIdFromStore=useSelector((state)=>state.ticketFilter.service_subtype_id)
  // const ticketSubServiceTypeIdFromStore=useSelector((state)=>state.ticketFilter.service_type_id)

  const handleDropdownChange = (label, value) => {
    if (label === "Ticket Status") {
      setTicketStatusLocal(value);
      dispatchRedux(setTicketStatus(value));
    } else if (label === "Year") {
      setYearLocal(value);
      dispatchRedux(setYear(value));
    } else if (label === "Priority") {
      setPriorityLocal(value);
      dispatchRedux(setPriority(value));
    } else if (label === "Client") {
      setClientLocal(value);
      dispatchRedux(setClientId(value));
    } else if (label === "Technician") {
      setTechnicianLocal(value);
      dispatchRedux(setTechnicianId(value));
    }
    else if (label === "Service-Type") {
      console.log("i called")
      console.log("bro the value is here",value)
      setServicetype(value);
      dispatchRedux(setServiceTypeId(value.id));
      dispatchRedux(setFilterServiceTypeId(value.id));
    
      if (value?.sub_services?.length > 0) {
        const subServices = value.sub_services.map((sub) => sub.sub_service_name);
        setSubServiceOptions(subServices);
      } else {
        setSubServiceOptions([]);
      }
    }
    else if(label=="Sub-Service-Type"){
      console.log("00000000sub service",value)
      dispatchRedux(setFilterSubServiceTypeId(value))
    }
    
      
      
  };
  

  const fetchDropdownData = async (label) => {
    dispatch({ type: "FETCH_START" });
    try {
      let result;
      if (label === "Ticket Status") {

          const res = await getTicketStatuses();
          result = res?.data?.data?.map((item) => item.status_name); 
        } else if (label === "Priority") {
        const res = await getPriorities();

        result = res?.data?.data?.map((item) => item.priority_name); 
    } else if (label === "Client") {
        const res = await getClientNames();

        result = res?.data?.clientsdata;  
        console.log("client",result)
      
      } else if (label === "Technician") {
        const res = await getTechnicians();

        result = res?.data.data; 
      } 
      
      else if (label === "Service-Type") {
        const res = await getServiceTypes();

        console.log("service type Response",res?.data?.service_types);

        const serviceTypes = res?.data?.service_types;
        
        setFullServiceData(serviceTypes);
      
        result = serviceTypes; 
      }
      
      else if (label === "Year") {
        const res = await fetch("/api/years");
        const data = await res.json();
        result = data?.data;
      }

      if (!Array.isArray(result)) {
        console.warn(`Expected array for ${label}, got:`, result);
        result = Object.keys(result || {}); 
      }

      dispatch({ type: "FETCH_SUCCESS", label, payload: result });
    } catch (error) {
      console.error("Dropdown fetch error:", error);
      dispatch({ type: "FETCH_ERROR", error: "Failed to fetch dropdown options" });
    }
  };

  useEffect(() => {
    fetchDropdownData("Ticket Status");
    fetchDropdownData("Year");
    fetchDropdownData("Priority");
    fetchDropdownData("Client");
    fetchDropdownData("Technician");
    fetchDropdownData("Service-Type");
  }, []);

  return (
    <div className="flex w-full flex-col items-start gap-y-4 px-4 py-6 sm:gap-x-6">
      <p className="xs:text-xl text-lg font-normal sm:text-xl">Filters</p>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Dropdown
          label="Ticket Status"
          options={state.data["Ticket Status"]}
          selected={ticketStausFromStore}
          setSelected={(val) => handleDropdownChange("Ticket Status", val)}
        />
        <Dropdown
          label="Year"
          options={state.data["Year"]}
          selected={year}
          setSelected={(val) => handleDropdownChange("Year", val)}
        />
        <Dropdown
          label="Priority"
          options={state.data["Priority"]}
          selected={ticketPriorityFromStore}
          setSelected={(val) => handleDropdownChange("Priority", val)}
        />
        <Dropdown
          label="Client"
          options={state.data["Client"]}
          selected={ticketClientFromStore?.client_name}
          setSelected={(val) => handleDropdownChange("Client", val)}
        />
        <Dropdown
          label="Technician"
          options={state.data["Technician"]}
          selected={ticketTechnicianIdFromStore?.full_name}
          setSelected={(val) => handleDropdownChange("Technician", val)}
        />
         <Dropdown
          label="Service-Type"
          options={state.data["Service-Type"]}
          selected={servicetype}
          setSelected={(val) => handleDropdownChange("Service-Type", val)}
        />
        <Dropdown
  label="Sub-Service-Type"
  options={subServiceOptions}
  selected={ticketServiceTypeIdFromStore}
  setSelected={(val) =>  handleDropdownChange("Sub-Service-Type",val)  } 
/>

      </div>
    </div>
  );
};

export default TicketFilter;


