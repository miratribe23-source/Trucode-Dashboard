import { Typography } from "@material-tailwind/react";
import React, { useState, useEffect, useRef } from "react";
import { IoIosArrowUp, IoIosArrowDown, IoMdAdd } from "react-icons/io";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Pagination from "../UiComponents/Pagination";
import { BiExport } from "react-icons/bi";
const TECH_HEAD = [
    " Technician name",
    " Mobile no",
    "Printer Model",
    "Service Date count",
   
    "Action",
  ];
  
  const TABLE_ROWS = [
    {
      technicianName: "Rahul Sharma",
      mobileNo: "9876543210",
      printerModel: "HP LaserJet Pro MFP",
      serviceDateCount: 3,
      action: "Assign",
    },
    {
      technicianName: "Amit Kumar",
      mobileNo: "9123456789",
      printerModel: "Canon Pixma G2020",
      serviceDateCount: 5,
      action: "Assign",
    },
    {
      technicianName: "Priya Mehta",
      mobileNo: "9812345678",
      printerModel: "Epson EcoTank L3150",
      serviceDateCount: 2,
      action: "Assign",
    },
    {
      technicianName: "Vikas Gupta",
      mobileNo: "9871234560",
      printerModel: "Brother DCP-T520W",
      serviceDateCount: 4,
      action: "Assign",
    },
    {
      technicianName: "Anjali Verma",
      mobileNo: "9987654321",
      printerModel: "Ricoh SP 210",
      serviceDateCount: 1,
      action: "Assign",
    },
  ];
  
  
  const ITEMS_PER_PAGE = 8;
  
export const Assigntechform = () => {
  // State for priority dropdown
  const [priority, setPriority] = useState("High");
  const [dropDownOpen, setIsDropDownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const priorityOptions = ["High", "Medium", "Low"];
   const [currentPage, setCurrentPage] = useState(1);
    const [openMenu, setOpenMenu] = useState(null); // Track which menu is open
  
    // Calculate total pages
    const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);
  
    // Get current page data
    const currentData = TABLE_ROWS.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );
  


  const filteredPriority = priorityOptions.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // State for area code dropdown
  const [areaCode, setAreaCode] = useState("+91");
  const [areaDropDownOpen, setAreaDropDownOpen] = useState(false);
  const [areaSearchQuery, setAreaSearchQuery] = useState("");
  const areaCodes = ["77887", "57571", "75744", "666861", "787581"];
  const filteredAreaCodes = areaCodes.filter((code) =>
    code.includes(areaSearchQuery)
  );

  const dropDownRef = useRef(null);
  const areaDropDownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
        setIsDropDownOpen(false);
      }
      if (
        areaDropDownRef.current &&
        !areaDropDownRef.current.contains(event.target)
      ) {
        setAreaDropDownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
   <div className="p-2">
      <div className="bg-blue-100 px-6 py-6 w-full shadow-sm rounded-md">
        <Typography
          variant="h6"
          color="blue-gray"
          className="font-bold text-lg pb-3"
        >
          Ticket Details
        </Typography>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1 */}
          <div>
            <Typography variant="medium" className="font-medium">
              Ticket Id:{" "}
              <span className="text-gray-700">09AAACH7409R1ZZ</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Client Name:{" "}
              <span className="text-gray-700">ABC Enterprises</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Company Name: <span className="text-gray-700">DYZPP8869H</span>
            </Typography>

            {/* Priority Dropdown */}
            <div
              className="relative text-gray-600 mt-2 w-full max-w-xs"
              ref={dropDownRef}
            >
              <Typography variant="medium" className="font-medium block">
                Priority
              </Typography>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-md border 
                 border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                onClick={() => setIsDropDownOpen(!dropDownOpen)}
              >
                {priority || "Select Priority"}
                {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
              </button>

              {/* Dropdown List */}
              {dropDownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  className="absolute z-10 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                >
                  {/* Search Field */}
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {/* Priority List */}
                  {filteredPriority.length > 0 ? (
                    filteredPriority.map((item) => (
                      <div
                        key={item}
                        className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                        onClick={() => {
                          setPriority(item);
                          setIsDropDownOpen(false);
                          setSearchQuery("");
                        }}
                      >
                        {item}
                      </div>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-sm text-gray-500">
                      No results found
                    </p>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <Typography variant="medium" className="font-medium">
              Created at:{" "}
              <span className="text-gray-700">2024-03-01 10:00 AM</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Printer: <span className="text-gray-700">Canon XYZ</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Mobile No: <span className="text-gray-700">+91-9876543210</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Department:{" "}
              <span className="text-gray-700">Warehouse No. 4, Kolhapur</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Point of Contact:{" "}
              <span className="text-gray-700">John Doe</span>
            </Typography>
          </div>

          {/* Column 3 */}
          <div>
            <Typography variant="medium" className="font-medium">
              Issue Title:{" "}
              <span className="text-gray-700">Paper Detection Error</span>
            </Typography>
            <Typography variant="medium" className="font-medium">
              Issue Description:{" "}
              <span className="text-gray-700">
                The machine fails to detect the paper, or the paper is not
                processed correctly during printing. This issue occurs
                intermittently and disrupts the workflow.
              </span>
            </Typography>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-4 items-center">
     
        <div className="relative text-gray-600 w-[220px]" ref={areaDropDownRef}>

        <Typography variant="medium" className="font-medium ">
                Areac code
              </Typography>
             
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
            onClick={() => setAreaDropDownOpen(!areaDropDownOpen)}
          >
            {areaCode}
            {areaDropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>

          {areaDropDownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
            >
              <input
                type="text"
                placeholder="Search..."
                className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                value={areaSearchQuery}
                onChange={(e) => setAreaSearchQuery(e.target.value)}
              />
              {filteredAreaCodes.length > 0 ? (
                filteredAreaCodes.map((code) => (
                  <div
                    key={code}
                    className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                    onClick={() => {
                      setAreaCode(code);
                      setAreaDropDownOpen(false);
                      setAreaSearchQuery("");
                    }}
                  >
                    {code}
                  </div>
                ))
              ) : (
                <p className="px-3 py-2 text-sm text-gray-500">No results found</p>
              )}
            </motion.div>
          )}
        </div>

        <div className="">

<Typography variant="medium" className="font-medium block">
        Select technician service date 
        </Typography>
       
  <input
    type="date"
    placeholder="Search Technician"
    className="w-full sm:w-80 md:w-96 lg:w-[220px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  />
  </div>

      </div>











      <div className="bg-white   flex flex-col w-full shadow-2xl mt-6 rounded-md">

<div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
  <input 
    type="text" 
    placeholder="Search Technician" 
    className="w-full sm:w-80 md:w-96 lg:w-[400px] p-2 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
  />


</div>
  <hr className="mx-2"/>
  <div className="overflow-x-auto mx-2 ">
  <table className="w-full min-w-max table-auto text-center">
    <thead>
      <tr className="bg-gray-200">
        {TECH_HEAD.map((head) => (
          <th key={head} className="border-b border-blue-gray-100 p-4 text-sm font-medium">
            <Typography variant="medium" color="black" className="font-medium">
              {head}
            </Typography>
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {currentData.map(({ technicianName,mobileNo,printerModel,serviceDateCount, action }, index) => {
        const isLast = index === currentData.length - 1;
        const rowClasses = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

        return (
          <tr key={index} className="text-sm font-normal border-b border-blue-gray-50">
            <td className={rowClasses}>{technicianName}</td>
            <td className={rowClasses}>{mobileNo}</td>
            <td className={rowClasses}>{printerModel}</td>
            <td className={rowClasses}>{serviceDateCount}</td>
            <td className={rowClasses} >
                
                
                <div className="rounded-md bg-green-200 px-1 py-2 text-xs font-semibold text-green-500">
                {action}
                    </div></td>


          </tr>
        );
      })}
    </tbody>
  </table>
</div>

 

        

        
     
 <div className="w-full flex items-end justify-end">
  <Pagination currentPage={1} totalPages={15}/>
 </div>
    </div>



    </div>
    </div>
  );
};

export default Assigntechform;
