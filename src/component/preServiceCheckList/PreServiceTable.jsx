import React, { useEffect, useState } from 'react'
import {Typography,} from "@material-tailwind/react";
import { FaTrash } from "react-icons/fa";
import { IoMdAdd } from "react-icons/io";
import { Link } from 'react-router-dom';
import { fetchPreServiceChcklistAPI } from '../../api_services/preServiceCheckListServices';
import CreatePreServiceChecklist from './CreatePreServiceChecklist';
import Pagination from '../UiComponents/Pagination';
import { EyeIcon } from 'lucide-react';
import { FaRegEyeSlash } from "react-icons/fa";

const PreServiceTable = () => {
    const [openDropdown, setOpenDropdown] = useState(false);
        const [openAddService, setOpenAddServices] = useState(false);
    

    const handleDropdown = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };
    const TECH_HEAD = [

        "CheckList Name",
        // "Product Model",
       "Action"
         
    ];
    const checklistData = [
        { checklist_template: "Safety Inspection", product_module: "Electrical" },
        { checklist_template: "Quality Control", product_module: "Manufacturing" },
        { checklist_template: "Maintenance Check", product_module: "Mechanical" },
    ];
    
    const [data, setData] = useState(checklistData);
    const [preSereviceData,setPreServiceData]=useState([])
    

    const handleDelete = (index) => {
        const updatedData = data.filter((_, i) => i !== index);
        setData(updatedData);
    };
    const handleOpenModal = () => {
      setOpenAddServices(true);
  };
    const fetchCheckListData=async()=>{
        try {
            const response=await fetchPreServiceChcklistAPI();
            console.log("before storing...",response.data["Pre-Installation Checklist"])
            setPreServiceData(response.data["Pre-Service Checklist"]);

            
            
        } catch (error) {
            console.log(error)
            
        }

    }
   useEffect(()=>{
    fetchCheckListData()

   },[openAddService])
   console.log("preService data is hre...",preSereviceData)
  return (
    <>
       <div className="">
                <div className="flex flex-col  lg:flex-row justify-start gap-6  px-4 py-6 ">
                    {/* Left Column - Table (800px max width) */}
                    <div className="flex flex-col gap-5 ">
    
                        <div className="bg-white max-w-[700px] w-full  shadow-2xl rounded-md">
                            {/* Search and Controls */}
    
                            <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6">
                            <Typography
                                variant="h6"
                                color="blue-gray"
                                className="font-bold text-xl  "
                            >Pre Service Check List
                            </Typography>
    
                              
                                                           <button  onClick={handleOpenModal} className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto">
                                                               <span className="font-bold">
                                                                   <IoMdAdd size={15} />
                                                               </span>
                                                               Create Pre Service Checklist 
                                                           </button>
                                                    
                            </div>
                            <hr className="mx-2" />
                            {/* Table Section */}
                            <div className="overflow-x-auto mx-2">
                            <table className="w-full min-w-max table-auto text-left ">
                    <thead>
                      <tr>
                        {TECH_HEAD.map((head) => (
                          <th
                            key={head}
                            className="border-b border-blue-gray-100 p-3 text-sm font-medium text-gray-700 "
                          >
                            {head}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {preSereviceData && preSereviceData?.map((item, index) => {
                        const {
                          id,
                          // checklist_template,
                          // product_module,
                          checklist_name,
                          // actions,
                          // call_start_time,
                          // call_end_time,
                          // call_duration,
                          // call_status,
                        } = item;
    
                        const isLast = index === checklistData.length - 1;
                        const classes = isLast
                          ? "p-4"
                          : "p-4 border-b border-blue-gray-50";
    
                        return (
                          <tr
                            key={id}
                            className="text-xs font-normal border-b px-3 border-blue-gray-50"
                          >
                            {/* <td className={classes} onClick={()=>{console.log("Hitting");fetchCurrentClientLogs(client_log_id)}}>{client_log_id}</td> */}
                            {/* <td>one</td> */}
                            <td className='px-3 py-2'>{checklist_name}</td>
                            {/* <td className={classes}>
                              {item.product_module}
                            </td> */}
                            <td className='px-3 py-2'>
                            <Link to="">

<h6 className="flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-sm text-gray-700 hover:bg-gray-100">
                                      <FaRegEyeSlash className="h-4 w-4 text-gray-500" /> 
    
</h6>
</Link>
                            
                            </td>
                             
                            </tr>
                             
                        );
                      })}
                    </tbody>
                  </table>
                            </div>
    
                            {/* Pagination */}
                            {/* <div className="w-full flex items-end justify-end px-4 py-4">
                                <Pagination  totalPages={15} />
                            </div> */}
                        </div>
                    </div>
                    {/* Right Column - Cards (400px max width) */}
    
                    {/* {showInfo && 
                    <div className="flex flex-col item-center space-y-0 ">  
    
                      {/* first will be client Info */}
    
                    
    
                    
                  
    
      {/* *******************this is for the Department and Product Info  ******************************************* */}
                   
    
                    {/* *****************************This is for Client Info *************************** */}
                  
    
                    {/* </div> */}

                    
                </div>
                <CreatePreServiceChecklist isOpen={openAddService}
                setIsOpen={setOpenAddServices} />
    
            </div>

            
      
    </>
  )
}

export default PreServiceTable
