

// import React from 'react'
// import { FaEdit, FaPencilAlt, FaTrash } from "react-icons/fa";
// import { Link, Outlet, useNavigate } from 'react-router-dom';
// import { useState, useMemo } from "react";

// export const AMCSTATUS = [
//     {
//         id: 1,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
//         status:"Reject"

//     },
//     {
//         id: 2,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
//         status:"Approve"

//     },
//     {
//         id: 3,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
//         status:"Approve"

//     },
//     {
//         id: 4,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
// status:"Approve"

//     },
//     {
//         id: 5,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
//         status:"Reject"

//     },
//     {
//         id: 6,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
//         status:"Reject"

//     },
//     {
//         id: 7,
//         cname: "John snow",
//         printermodal: "H9Trucode® LC2000 Laser650",
//         purchasedate: "02-05-2024",
//         amcstatus: "In Warranty",
//         warrantystatus: "In Warranty",
//         ServiceType:"Service Repair Request",
// status:"Approve"
//     },
// ];

// export const clients = [
//     { name: "Alic3r334e Johnson" },
//     { name: "Bob Smith" },
//     { name: "Charlie Davis" },
//     { name: "Diana Wilson" },
//     { name: "Ethan Brown" },
//     { name: "Fiona Clarke" },
//     { name: "George Miller" },
//     { name: "Hannah Lewis" },
//     { name: "Ian Walker" },
//     { name: "Julia Adams" },
//     { name: "Kevin Harris" },
//     { name: "Laura Martin" },
// ];

// export const service = [
//     { name: "Alice Johnson" },
//     { name: "Bob Smith" },
//     { name: "Charlie Davis" },
//     { name: "Diana Wilson" },
//     { name: "Ethan Brown" },
//     { name: "Fiona Clarke" },
//     { name: "George Miller" },
//     { name: "Hannah Lewis" },
//     { name: "Ian Walker" },
//     { name: "Julia Adams" },
//     { name: "Kevin Harris" },
//     { name: "Laura Martin" },
// ];


// export const maintainance = [
//     { name: "Expired" },
//     { name: "Active" },
//     { name: "In warranty" },
// ];


// const Maintainance = () => {
//     const [productList, setProductList] = useState(AMCSTATUS);
//     const [rowsLimit] = useState(10);
//     const [rowsToShow, setRowsToShow] = useState(productList.slice(0, rowsLimit));
//     const [customPagination, setCustomPagination] = useState([]);
//     const [totalPage] = useState(Math.ceil(productList?.length / rowsLimit));
//     const [currentPage, setCurrentPage] = useState(0);
//     const [isOpenClient, setIsOpenClient] = React.useState(false);
//     const [isOpenYear, setIsOpenYear] = React.useState(false);
//     const [isOpenService, setIsOpenService] = React.useState(false);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [searchQueryservice, setSearchQueryservice] = useState('');
//     const [isModalVisible, setModalVisible] = useState(false);
//     const [isOpenmaintainance, setIsOpenmaintainance] = React.useState(false);
//     const [searchQuerymaintainance, setSearchQuerymaintainance] = useState('');

//     const handleApproveClick = () => {
//       setModalVisible(true);
//     };

//     const handleCloseModal = () => {
//       setModalVisible(false);
//     };

//     const toggleDropdowmaintainance = () => setIsOpenmaintainance(!isOpenmaintainance);


//     const toggleDropdown = () => setIsOpenClient(!isOpenClient);
//     const toggleDropdownservice = () => setIsOpenService(!isOpenService);

//     const handleSearchChange = (e) => setSearchQuery(e.target.value);
//     const handleSearchChangesevice = (e) => setSearchQueryservice(e.target.value);
//     const handleSearchChangemaintainance = (e) => setSearchQuerymaintainance(e.target.value);

//     // Filter clients based on search query
//     const filteredClients = clients.filter(client =>
//         client.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//      // Filter clients based on search query
//      const filteredservice = service.filter(s =>
//         s.name.toLowerCase().includes(searchQueryservice.toLowerCase())
//     );

//     const filteredmaintainance = maintainance.filter(maintainance =>
//         maintainance.name.toLowerCase().includes(searchQuerymaintainance.toLowerCase())
//     );

//     const navigate = useNavigate();

//     const handleAddTechnicianClick = () => {
//         navigate("/Maintainance/assignservices");
//     };


//     const handleEditClick = (technician) => {
//         setEditingTechnician(technician);
//     };

//     const handleDeleteClick = (id) => {
//         if (window.confirm("Are you sure you want to delete this technician?")) {
//             const updatedList = productList.filter((tech) => tech.id !== id);
//             setProductList(updatedList);
//             updateRowsToShow(updatedList, currentPage);
//         }
//     };
//     const nextPage = () => {
//         const startIndex = rowsLimit * (currentPage + 1);
//         const endIndex = startIndex + rowsLimit;
//         const newArray = AMCSTATUS.slice(startIndex, endIndex);
//         setRowsToShow(newArray);
//         setCurrentPage(currentPage + 1);
//     };
//     const changePage = (value) => {
//         const startIndex = value * rowsLimit;
//         const endIndex = startIndex + rowsLimit;
//         const newArray = AMCSTATUS.slice(startIndex, endIndex);
//         setRowsToShow(newArray);
//         setCurrentPage(value);
//     };
//     const previousPage = () => {
//         const startIndex = (currentPage - 1) * rowsLimit;
//         const endIndex = startIndex + rowsLimit;
//         const newArray = AMCSTATUS.slice(startIndex, endIndex);
//         setRowsToShow(newArray);
//         if (currentPage > 1) {
//             setCurrentPage(currentPage - 1);
//         } else {
//             setCurrentPage(0);
//         }
//     };
//     useMemo(() => {
//         setCustomPagination(
//             Array(Math.ceil(productList?.length / rowsLimit)).fill(null)
//         );
//     }, []);
//     return (
//         <>
//             <div className="flex justify-between flex-row-reverse items-center pt-0 pb-4">
//                 <div className="btn-blue cursor-pointer" onClick={handleAddTechnicianClick}>
//                     <h4 className="text-lg text-white">Assign service</h4>
//                 </div>
//                 <div className='flex  gap-10'>
// <div>
//                     <div>
//                         <button
//                             id="dropdownDefaultButton"
//                             onClick={toggleDropdown}
//                             data-dropdown-toggle="dropdown"
//                             className="bg-gray-50 border border-gray-300 text-gray-900 mb-2 dark:focus:ring-primary dark:focus:border-primary 
//                             font-medium rounded-lg text-sm px-2 py-2.5  text-center inline-flex items-center "
//                             type="button"
//                         >
//                             Select Client
//                             <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
//                                 <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
//                             </svg>
//                         </button>
//                         {isOpenClient && (
//                             <div id="dropdown" className="z-10 absolute  bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
//                                 <input
//                                     type="text"
//                                     placeholder="Search"
//                                     value={searchQuery}
//                                     onChange={handleSearchChange}
//                                     className="px-4 py-2 w-full text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 rounded-t-lg focus:outline-none"
//                                 />
//                                 <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
//                                     {filteredClients.length > 0 ? (
//                                         filteredClients.slice(0, 5).map((client, index) => (
//                                             <li key={index}>
//                                                 <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
//                                                     {client.name}
//                                                 </a>
//                                             </li>
//                                         ))
//                                     ) : (

//                                         <li>
//                                             <span className="block px-4 py-2 text-gray-500">Not found</span>

//                                         </li>
//                                     )}
//                                 </ul>
//                             </div>
//                         )}
//                     </div>
//                 </div>
//                 <div>
//       <button
//         id="dropdownDefaultButton"
//         onClick={toggleDropdownservice}
//         data-dropdown-toggle="dropdown"
//         className="bg-gray-50 border border-gray-300 text-gray-900 mb-2 dark:focus:ring-primary dark:focus:border-primary
//                             font-medium rounded-lg text-sm px-2 py-2.5  text-center inline-flex items-center "
//         type="button"
//       >
//                             Select Service
//                             <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
//           <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
//         </svg>
//       </button>
//       {isOpenService && (
//        <div id="dropdown" className="z-10 absolute  bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
//     <input
//             type="text"
//             placeholder="Search"
//             value={searchQueryservice}
//             onChange={handleSearchChangesevice}
//             className="px-4 py-2 w-full text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 rounded-t-lg focus:outline-none"
//           />
//     <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
//     {filteredservice.length > 0 ? (
//               filteredservice.slice(0, 5).map((s, index) => (
//                 <li key={index}>
//                   <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
//                     {s.name}
//                   </a>
//                 </li>
//               ))
//             ) : (
//               <li>
//                 <span className="block px-4 py-2 text-gray-500">Not found</span>
//               </li>
//             )}
//           </ul>
//         </div>
//       )}
//     </div>

//     <div>
//                         <button
//                             id="dropdownDefaultButton"
//                             onClick={toggleDropdowmaintainance}
//                             data-dropdown-toggle="dropdown"
//                             className="bg-gray-50 border border-gray-300 text-gray-900 mb-2 dark:focus:ring-primary dark:focus:border-primary 
//                             font-medium rounded-lg text-sm px-2 py-2.5  text-center inline-flex items-center "
//                             type="button"
//                         >
//                             Maintance status
//                             <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
//                                 <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4" />
//                             </svg>
//                         </button>
//                         {isOpenmaintainance && (
//                             <div id="dropdown" className="z-10 absolute  bg-white divide-y divide-gray-100 rounded-lg shadow-lg w-44 dark:bg-gray-700">
//                                 <input
//                                     type="text"
//                                     placeholder="Search"
//                                     value={searchQuerymaintainance}
//                                     onChange={handleSearchChangemaintainance}
//                                     className="px-4 py-2 w-full text-sm text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-600 rounded-t-lg focus:outline-none"
//                                 />
//                                 <ul className="py-3 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="dropdownDefaultButton">
//                                     {filteredmaintainance.length > 0 ? (
//                                         filteredmaintainance.slice(0, 5).map((client, index) => (
//                                             <li key={index}>
//                                                 <a href="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
//                                                     {client.name}
//                                                 </a>
//                                             </li>
//                                         ))
//                                     ) : (
//                                         <li>
//                                             <span className="block px-4 py-2 text-gray-500">Not found</span>
//                                         </li>
//                                     )}
//                                 </ul>
//                             </div>
//                         )}
//                     </div>
// </div>
//    </div>
//             <div className="card bg-white flex items-center justify-center">
//                 <div className="w-full px-2">
//                     <div className="w-full overflow-x-scroll md:overflow-auto max-w-7xl mt-2">
//                         <table className="w-full text-sm text-left rtl:text-right text-gray-600">
//                             <thead>
//                                 <tr className="bg-[#222E3A]/[6%]">
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Client code</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Client Name</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Printer model</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Maintainance Staus</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Purchase date</th>

//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Warranty Staus</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Service Type</th>
//                                     <th className="py-3 px-3 text-[#212B36] font-bold">Status</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {rowsToShow.map((data) => (
//                                     <tr
//                                         className={`${data.id % 2 === 0 ? "bg-[#919192]/[6%]" : "bg-white"}`}
//                                         key={data.id}
//                                     >
//                                         <td className="py-3 px-3">{data.id}</td>
//                                         <td className="py-3 px-3">{data.cname}</td>
//                                         <td className="py-3 px-3">{data.printermodal}</td>
//                                         <td className="py-3 px-3">{data.amcstatus}</td>
//                                         <td className="py-3 px-3">{data.purchasedate}</td>

//                                         <td className="py-3 px-3">{data.warrantystatus}</td>
//                                         <td className="py-3 px-3">{data.ServiceType}</td>


//                                         <td className="py-3 px-3">
//                                             <button className={` text-center py-2 px-3 flex  align-middle ${data.status === "Reject" ? "btn-notassign" : "btn-assign"
//                                                 }`}

//                                                 onClick={handleApproveClick}
//                                                 >
//                                                 {data.status}
//                                             </button>
//                                         </td>

//                                         {/* <td className="py-2 px-3 flex items-center gap-4">

//                                             <Link to="/Maintainance/assignMaintainance">
//                                                 <FaEdit size={20}
//                                                     className="text-primary cursor-pointer"
//                                                     onClick={() => handleEditClick(data)}
//                                                 />
//                                             </Link>
//                                             <FaTrash size={20}
//                                                 className="text-red-500 cursor-pointer"
//                                                 onClick={() => handleDeleteClick(data.id)}
//                                             />
//                                         </td> */}

//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>

//                     <div className="flex justify-between items-center mt-2">
//                         <div className="text-lg">
//                             Showing {currentPage * rowsLimit + 1} to{" "}
//                             {Math.min((currentPage + 1) * rowsLimit, AMCSTATUS.length)} of{" "}
//                             {AMCSTATUS.length} entries
//                         </div>
//                         <div className="flex">
//                             <button
//                                 className={`prev-btn px-3 py-1 ${currentPage === 0 && "pointer-events-none"}`}
//                                 onClick={previousPage}
//                             >
//                                 Previous
//                             </button>
//                             {customPagination.map((_, index) => (
//                                 <button
//                                     className={`px-3 py-1 ${currentPage === index ? "bg-primary text-white" : "bg-gray-200"
//                                         }`}
//                                     key={index}
//                                     onClick={() => changePage(index)}
//                                 >
//                                     {index + 1}
//                                 </button>
//                             ))}
//                             <button
//                                 className={`next-btn px-3 py-1 ${currentPage === totalPage - 1 && "pointer-events-none"
//                                     }`}
//                                 onClick={nextPage}
//                             >
//                                 Next
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>



//             {isModalVisible && (

//       <div  id="popup-modal" tabindex="-1" className=" overflow-y-auto overflow-x-hidden fixed
//        top-0 right-0 left-0 bg-[#fffafabf] z-50 justify-center flex items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
//           <div className="relative p-4 w-full max-w-md max-h-full">
//               <div className="relative bg-white rounded-lg shadow-lg dark:bg-gray-700">
//                   <button type="button"                 onClick={handleCloseModal}
//        className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="popup-modal">
//                       <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
//                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
//                       </svg>
//                       <span className="sr-only">Close modal</span>
//                   </button>
//                   <div className="p-4 md:p-5 text-center">
//                       <svg className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
//                           <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
//                       </svg>
//                       <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">Provide service directly without AMC</h3>
//                       <button data-modal-hide="popup-modal" type="button" className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center">
//                          Reject
//                       </button>
//                       <Link to="/Maintainance/assignMaintainance">

//                       <button data-modal-hide="popup-modal" type="button" className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">


//                         Approve</button>
//                       </Link>
//                   </div>
//               </div>
//           </div>
//       </div>
//             )}


//         </>
//     );
// };
// export default Maintainance;

import { useState } from "react";
import { PencilIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
import {
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  Card,
  CardHeader,
  Typography,
  Button,
  CardBody,
  CardFooter,
  IconButton,
  Input,
  Switch,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Select,
  Option,
} from "@material-tailwind/react";
import { Link } from "react-router-dom";

const TECH_HEAD = [
  "Client code",
  "Client Name",
  "Printer model",
  "Purchase date",
  "Maintainace status",
  "Warrenty status",
  "Service type",
  "Action",
];

const MAINTAINACE_ROWS = [
    {
        id: 1,
        cname: "John Snow",
        printermodal: "H9Trucode® LC2000 Laser650",
        purchasedate: "02-05-2024",
        amcstatus: "In Warranty",
        warrantystatus: "In Warranty",
        ServiceType: "Service Repair Request",
        status: "Reject"
    },
    {
        id: 2,
        cname: "Arya Stark",
        printermodal: "Canon Maxify MB2120",
        purchasedate: "15-03-2023",
        amcstatus: "Expired",
        warrantystatus: "Expired",
        ServiceType: "Installation Request",
        status: "Approved"
    },
    {
        id: 3,
        cname: "Tyrion Lannister",
        printermodal: "Brother HL-L2390DW",
        purchasedate: "10-08-2022",
        amcstatus: "In Warranty",
        warrantystatus: "Expired",
        ServiceType: "Maintenance Request",
        status: "Pending"
    },
    {
        id: 4,
        cname: "Daenerys Targaryen",
        printermodal: "HP LaserJet Pro M404n",
        purchasedate: "22-11-2023",
        amcstatus: "In Warranty",
        warrantystatus: "In Warranty",
        ServiceType: "Service Repair Request",
        status: "Completed"
    },
    {
        id: 5,
        cname: "Bran Stark",
        printermodal: "Epson EcoTank ET-3760",
        purchasedate: "05-06-2021",
        amcstatus: "Expired",
        warrantystatus: "Expired",
        ServiceType: "Replacement Request",
        status: "Rejected"
    },
    {
        id: 6,
        cname: "Jaime Lannister",
        printermodal: "Xerox Phaser 6510",
        purchasedate: "30-09-2023",
        amcstatus: "In Warranty",
        warrantystatus: "In Warranty",
        ServiceType: "Installation Request",
        status: "Approved"
    },
    {
        id: 7,
        cname: "Cersei Lannister",
        printermodal: "Ricoh SP 3710DN",
        purchasedate: "12-07-2022",
        amcstatus: "Expired",
        warrantystatus: "Expired",
        ServiceType: "Service Repair Request",
        status: "Pending"
    },
    {
        id: 8,
        cname: "Sandor Clegane",
        printermodal: "Lexmark MB2236adw",
        purchasedate: "19-01-2024",
        amcstatus: "In Warranty",
        warrantystatus: "In Warranty",
        ServiceType: "Maintenance Request",
        status: "Completed"
    },
    {
        id: 9,
        cname: "Samwell Tarly",
        printermodal: "Samsung Xpress M2835DW",
        purchasedate: "28-04-2023",
        amcstatus: "In Warranty",
        warrantystatus: "Expired",
        ServiceType: "Replacement Request",
        status: "Rejected"
    },
    {
        id: 10,
        cname: "Jorah Mormont",
        printermodal: "Kyocera ECOSYS P2235dw",
        purchasedate: "07-10-2022",
        amcstatus: "Expired",
        warrantystatus: "Expired",
        ServiceType: "Service Repair Request",
        status: "Pending"
    }

];







export const clients = [
    { name: "Alic3r334e Johnson" },
    { name: "Bob Smith" },
    { name: "Charlie Davis" },
    { name: "Diana Wilson" },
    { name: "Ethan Brown" },
    { name: "Fiona Clarke" },
    { name: "George Miller" },
    { name: "Hannah Lewis" },
    { name: "Ian Walker" },
    { name: "Julia Adams" },
    { name: "Kevin Harris" },
    { name: "Laura Martin" },
  ];
  
  export const year = [
    { year: 2022 },
    { year: 2023 },
    { year: 2024 },
    { year: 2025 },
  ];
  
  export const service = [
    { name: "Alice Johnson" },
    { name: "Bob Smith" },
    { name: "Charlie Davis" },
    { name: "Diana Wilson" },
    { name: "Ethan Brown" },
    { name: "Fiona Clarke" },
    { name: "George Miller" },
    { name: "Hannah Lewis" },
    { name: "Ian Walker" },
    { name: "Julia Adams" },
    { name: "Kevin Harris" },
    { name: "Laura Martin" },
  ];
  
  export const Status = [
    { name: "In warranty" },
    { name: "Expired" },
  ];
  



const ITEMS_PER_PAGE = 8;

export function Maintainance() {
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(null);

  const handleOpen = (dialogSize) => {
    setSize(dialogSize === size ? null : dialogSize);
  };
 
  const totalPages = Math.ceil(MAINTAINACE_ROWS.length / ITEMS_PER_PAGE);

  // Get current page data
  const currentData = MAINTAINACE_ROWS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );




  return (
<>

<div className="flex justify-between pb-4">

<div className="flex flex-nowrap gap-x-6">
  <div className="w-48">
    <Select color="blue" label="Select Client" isSearchable>
      {clients.map((client, index) => (
        <Option key={index}>{client.name}</Option>
      ))}
    </Select>
  </div>

  <div className="w-48">
    <Select color="blue" label="Select Year">
      {year.map((year, index) => (
        <Option key={index}>{year.year}</Option>
      ))}
    </Select>
  </div>

  <div className="w-48">
    <Select color="blue" label="Select Service">
      {service.map((srv, index) => (
        <Option key={index}>{srv.name}</Option>
      ))}
    </Select>
  </div>

  <div className="w-48">
    <Select color="blue" label="Select Status">
      {Status.map((status, index) => (
        <Option key={index}>{status.name}</Option>
      ))}
    </Select>
  </div>
</div>
<div className="flex  ">
</div>




<Link to="/Maintainance/assignservices">

<Button className="flex items-center gap-3 bg-primary" size="sm">
         Assign service
            </Button>
</Link>

</div>

    <Card className="h-full w-full">
      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="mb-4 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Typography variant="h4" color="blue-gray">
              Maintainance list
            </Typography>
            
          </div>
          <div className="flex w-full shrink-0 gap-2 md:w-max pt-5 pb-5">
            <div className="w-full md:w-72">
              <Input label="Search" icon={<MagnifyingGlassIcon className="h-4 w-5" />} />
            </div>
        
          </div>
        </div>
      </CardHeader>
      <CardBody className="overflow-auto px-0">
        <table className="w-full min-w-max table-auto text-left">
          <thead>
            <tr>
              {TECH_HEAD.map((head) => (
                <th key={head} className="border-b border-blue-gray-100 bg-gray-200 p-4">
                  <Typography variant="medium" color="black" className="font-medium leading-none ">
                    {head}
                  </Typography>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.map(({ id, cname, printermodal, purchasedate, amcstatus, warrantystatus,ServiceType,status }, index) => {
              const isLast = index === currentData.length - 1;
              const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

              return (
                <tr key={id}>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-bold">
                      {id}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {cname}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {printermodal}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {purchasedate}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {amcstatus}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {warrantystatus}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <Typography variant="small" color="blue-gray" className="font-normal">
                      {ServiceType}
                    </Typography>
                  </td>
                  <td className={classes}>
                    <div className="flex gap-2">

                    <Button onClick={() => handleOpen("sm")} color="green" >
                    Assign</Button>
                  <Button color="red"> Reject</Button>
                    </div>

                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </CardBody>
      <CardFooter className="flex items-center justify-between border-t border-blue-gray-50  p-4">
        <Button
          variant="outlined"
          size="sm"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </Button>
        <div className="flex items-center gap-2">
          {[...Array(totalPages)].map((_, index) => (

           <IconButton
              key={index + 1}
              variant={currentPage === index + 1 ? "outlined" : "text"}
              size="sm"
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </IconButton>

         ))}
        </div>
        <Button
          variant="outlined"
          size="sm"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </Button>
      </CardFooter>
    </Card>



    <Dialog open={size === "sm"} handler={() => handleOpen("sm")} size="sm">
    <DialogHeader>Provide service directly without Maintainance</DialogHeader>
       
        <DialogFooter>
          <Button
            variant="text"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>Reject</span>
          </Button>
          <Button variant="gradient" color="green" onClick={handleOpen}>
            <span>Assign</span>
          </Button>
        </DialogFooter>
      </Dialog>


    </>
  );
}

export default Maintainance ;
