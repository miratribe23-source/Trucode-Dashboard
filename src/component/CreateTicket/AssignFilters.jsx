import React, { useEffect, useState } from 'react'
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { motion } from "framer-motion";
import { select } from '@syncfusion/ej2-base';
import { setPincode,setCityName, } from '../../store/ticket/assignTicketFilters';
import { useDispatch, useSelector } from 'react-redux';
import { getPinCodeListAPI } from '../../api_services/technicianService';
import { setSearch } from '../../store/ticket/assignTicketFilters';

const AssignFilters = () => {
   
    const [newPinCodeList,setNewPinCodeList]=useState([]);

 

  const dispatch=useDispatch()
const dataFromStore=useSelector((state)=>state.assignToTechnicianFilter);


  const handleDropdownChange=(label,val)=>{
    console.log("Label and value--> ",label,val)
    if(label==="pincode"){
        dispatch(setPincode(val));
    }
    else if(label==="cityName"){
        dispatch(setCityName(val));
    }
  }
  const fetchAllPinCodeList=async()=>{
    try {
      const response=await getPinCodeListAPI();
      if(response.status===200){
      setNewPinCodeList(response.data);

      }

    } catch (error) {
      
    }
  }
  console.log("new pincode list from server====",newPinCodeList);

    const handleSearch=(e)=>{
    console.log("aaaaa",e.target.value);
    dispatch(setSearch(e.target.value))
     
  }
 
const Dropdown = ({ label, options, selected, setSelected }) => {
  const [dropDownOpen, setIsDropDownOpen] = useState(false);

  return (
    <div className="relative w-64 text-gray-600">
      <label className="block text-sm mb-1">{label}</label>
      
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
        onClick={() => setIsDropDownOpen(!dropDownOpen)}
      >
        <span>
          {selected ? selected : `Select ${label}`}
        </span>
        {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </button>

      {dropDownOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
        >  
       {/* Clickable label as an option */}
    <div
      className="cursor-pointer px-3 py-2 text-sm text-gray-500 hover:bg-gray-100"
      onClick={() => {
        setSelected("");         // Set empty value
        setIsDropDownOpen(false); // Close dropdown
      }}
    >
      {label}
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
useEffect(()=>{
  fetchAllPinCodeList()
},[])

  return (
    <>
     <div className='flex flex-row w-[60%] mx-auto justify-between p-2 m-3'>
      <div className="flex w-full flex-col items-center gap-y-4 px-4 py-6 sm:flex-row sm:justify-between sm:gap-x-6 ">
                        <input
                            type="text"
                            placeholder="Search Technician"
                            className="w-full rounded-md border border-gray-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary sm:w-80 md:w-96 lg:w-[400px]"
                            onChange={(e)=>handleSearch(e)}
                        />
                    </div>
                            <Dropdown 
                            label="Select Pincode"
                            options={newPinCodeList}
                            selected={dataFromStore?.pincode}
                            setSelected={(val)=>handleDropdownChange("pincode",val)}


                            />
                             {/* <Dropdown 
                            label="Select City"
                            options={cityList}
                            selected={dataFromStore?.cityName}
                            setSelected={(val)=>handleDropdownChange("cityName",val)}


                            /> */}
                        </div>

      
    </>
  )
}

export default AssignFilters
