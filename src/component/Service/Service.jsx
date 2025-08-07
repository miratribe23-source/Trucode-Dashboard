import { useCallback, useEffect, useState } from "react";
import { EllipsisVerticalIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/solid";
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
} from "@material-tailwind/react";
import { Link } from "react-router-dom";
import { IoAdd } from "react-icons/io5";
import { IoMdAdd } from "react-icons/io";
import { BiExport } from "react-icons/bi";
import Pagination from "../UiComponents/Pagination";
import pro from "../../assets/product-image.jpg";
import { setProductsData } from "../../store/productSlice/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAllProductsAPI } from "../../api_services/productService";
import ServiceSkeleton from "./Loaders/ServiceSkeleton";
import { getAllServices, viewServiceAPI,deleteServiceAPI } from "../../api_services/serviceService";

import { setServiceData } from "../../store/ServiceSlice/ServiceSlice";
import { data } from "autoprefixer";
import Serviceadd from "./Serviceadd";
import Serviceedit from "./Serviceedit";
import debounce from "lodash.debounce";
import { DeleteIcon } from "lucide-react";
import Swal from "sweetalert2";
const TECH_HEAD = [
  "Service name",
  "Sub Service",
  "Action",
];

const TABLE_ROWS = [
  {
    id: 1,
    name: "John Snow",
    subService: "Consultation",
  },
  {
    id: 2,
    name: "John Snow",
    subService: "Installation",
  },
  {
    id: 3,
    name: "John Snow",
    subService: "Maintenance",
  },


];


const ITEMS_PER_PAGE = 8;

export function Service() {
  const dispatch = useDispatch();
  const ServiceData = useSelector((state) => state.service.data)
  const [currentPage, setCurrentPage] = useState(1);
  const [fetchingData, setFetchingData] = useState(false);
  const [openAddService, setOpenAddServices] = useState(false);
 const [pageInfo,setPageInfo]=useState({currentPage:"",totalPages:""});;    
    const[customEntry,setCustomEntry]=useState(null)
  const [openEditservice, setOpenEditservice] = useState(null);

  const [editServiceData, setEditServiceData] = useState(null); // Store fetched data
  const [searchTerm,setSearchTerm]=useState(null)

  const totalPages = Math.ceil(TABLE_ROWS.length / ITEMS_PER_PAGE);

  const currentData = TABLE_ROWS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const fetAllServices = async () => {
    setFetchingData(true);

    try {
      const response = await getAllServices(pageInfo,customEntry,searchTerm);

      if (response.status === 200) {
      console.log("888888888888888888888", response.data.service_types);

        dispatch(setServiceData({ data: response.data.service_types }));

        setPageInfo({currentPage:response.data.service_types.current_page,totalPages:response.data.service_types.last_page});
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  
const handleSearch=useCallback((query)=>{
  if(debounce.current) clearTimeout(debounce.current);
  debounce.current=setTimeout(() => {
     getAllServices(query).then((res)=>{
        dispatch(setServiceData({ data: res.data.service_types }));
     })
  }, 500);
})
const HandleChangeSearchTerm=(event)=>{
  setSearchTerm(event.target.value);
}

const deleteService=async(id)=>{
  try {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        const response = await deleteServiceAPI(id);

    if (response.status === 200) {
      // Handle success, e.g., show a success message
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
      });

      // Refresh the service list after deletion
      fetAllServices();
    }
    else{
      Swal.fire({
        title: "Error!",
        text: "Failed to delete the service.",
        icon: "error"
      });
    }
  }
})
  } catch (error) {
    console.error("Error deleting service:", error);
    Swal.fire({
      title: "Error!",
      text: "Failed to delete the service.",
      icon: "error"
    })

    // Handle error, e.g., show an error message
  }
}



  // Handle Edit Click - Fetch Data by ID
  const handleEditClick = async (id) => {
    const serviceData = await viewServiceAPI(id);
    if (serviceData) {
      setEditServiceData(serviceData); // Set data in state
      setOpenEditservice(true); // Open edit modal
    }
  };

  useEffect(() => {
    fetAllServices()
  }, [openAddService, openEditservice,pageInfo.currentPage,customEntry,searchTerm]);
 


  return (
    <div className="mt-4">

      <div className="flex flex-col w-full max-w-2xl bg-white rounded-md shadow-2xl">

        <div className="flex flex-col gap-y-4 items-center px-4 py-6 w-full sm:flex-row sm:justify-between sm:gap-x-6">
           
<div></div>
          <div className="flex flex-col gap-2 items-center w-full sm:flex-row sm:gap-4 sm:w-auto">
             





            <button
              onClick={() => setOpenAddServices(true)}

              className="flex gap-1 items-center px-4 py-2 w-full text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto">
              <span className="font-bold"><IoMdAdd size={15} /></span>Add Service
            </button>

          </div>

        </div>
        <hr className="mx-2" />


        <div className="overflow-x-auto mx-2">
          <table className="w-full min-w-max text-left table-auto">
            <thead>
              <tr>
                {TECH_HEAD.map((head) => (
                  <th key={head} className="p-4 border-b border-blue-gray-100">
                    <Typography variant="medium" color="black" className="text-sm font-medium leading-none">
                      {head}
                    </Typography>
                    
                  </th>
                  
                ))}
                
              </tr>
            </thead>








            {!ServiceData && fetchingData ? (
              <ServiceSkeleton />
            ) : (
              <>
                {ServiceData?.length <= 0 && !fetchingData ? (
                  "No Data Found"
                )
                  : (



                    <tbody>
                      {ServiceData && ServiceData.map(({ id, type_of_service, sub_services }, index) => {
                        const isLast = index === ServiceData.length - 1;
                        const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

                        return (
                          <tr key={index} className="text-xs font-normal border-b border-blue-gray-50">

                            <td className="px-3 py-2">
                              {type_of_service}
                            </td>
                            <td className="px-3 py-2">
                              {sub_services.map((sub, index) => (<>{sub?.sub_service_name}{sub_services?.length - 1 != index && <>,&nbsp;</>}</>))}
                            </td>


                            <td className="relative px-3 py-2 text-left">

                              <button
                               onClick={() => {
                                console.log("Clicked Service ID:", id); // Debug ID
                                handleEditClick(id);
                              }}
                                // onClick={() => setOpenEditservice(true)}
                                className="p-2 rounded-full transition hover:bg-gray-200"
                              >
                                <PencilSquareIcon className="w-4 h-4 text-gray-500" />
                              </button>

                              <button onClick={()=>{
                                deleteService(id)
                              }}>
                                <TrashIcon className="w-4 h-4 text-gray-500" />
                              </button>

                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  )}

              </>
            )}

          </table>
        </div>
        <div className="flex justify-end items-end w-full">
          {/* <Pagination currentPage={pageInfo.currentPage} totalPages={pageInfo.totalPages}
           onPageChange={(page)=>
                        setPageInfo(prev=>({
                          ...prev,
                          currentPage:page
                        }))

                        }
          /> */}
        </div>

        <Serviceadd
          isOpen={openAddService}
          setIsOpen={setOpenAddServices}
        />
        <Serviceedit
          isOpen={openEditservice}
          setIsOpen={setOpenEditservice}
        serviceData={editServiceData} // Pass fetched data to edit modal

        />



      </div>
    </div>
  );
}

export default Service;
