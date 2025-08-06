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
import { getAllServices, viewServiceAPI } from "../../api_services/serviceService";
import { setServiceData } from "../../store/ServiceSlice/ServiceSlice";
import { data } from "autoprefixer";
import Serviceadd from "./Serviceadd";
import Serviceedit from "./Serviceedit";
import debounce from "lodash.debounce";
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

      <div className="bg-white  flex flex-col w-full max-w-2xl shadow-2xl rounded-md">

        <div className="w-full flex flex-col sm:flex-row items-center sm:justify-between gap-y-4 sm:gap-x-6 px-4 py-6 ">
           
<div></div>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto">
             





            <button
              onClick={() => setOpenAddServices(true)}

              className="text-sm px-4 py-2 flex items-center gap-1 bg-primary text-white rounded-md hover:shadow-xl transition-all w-full sm:w-auto">
              <span className="font-bold"><IoMdAdd size={15} /></span>Add Service
            </button>

          </div>

        </div>
        <hr className="mx-2" />


        <div className="overflow-x-auto mx-2">
          <table className="w-full min-w-max table-auto text-left ">
            <thead>
              <tr>
                {TECH_HEAD.map((head) => (
                  <th key={head} className="border-b border-blue-gray-100  p-4">
                    <Typography variant="medium" color="black" className="font-medium text-sm leading-none ">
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


                            <td className="px-3 py-2 text-left relative">

                              <button
                               onClick={() => {
                                console.log("Clicked Service ID:", id); // Debug ID
                                handleEditClick(id);
                              }}
                                // onClick={() => setOpenEditservice(true)}
                                className="p-2 rounded-full hover:bg-gray-200 transition"
                              >
                                <PencilSquareIcon className="w-4 h-4 text-gray-500" />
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
        <div className="w-full flex items-end justify-end">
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
