import React, { useEffect, useState } from 'react'
import {
    Card,
    CardBody,
    CardHeader,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@material-tailwind/react";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { Link, useLocation } from "react-router-dom";
import Pagination from '../../UiComponents/Pagination';
import { EyeIcon } from "lucide-react";
import { IoMdAdd } from "react-icons/io";
import PrinterAdd from './PrinterAdd';
import EditPrinter from './EditPrinter';
import { getClientWiseProducts } from '../../../api_services/productService';
const TECH_HEAD = [ "Product Name", "Product Image","Barcode Number", "View", ,"Service History","Preventive Tickets"];
import {fielUrl}from "../../../config/url"
import ViewPrinterDetails from './ViewPrinterDetails';
import {  getDepartmentProductAPI } from '../../../api_services/assignedProduct';

const ViewPrinters = ({currentDepartmentId, branchId,fetchProductsAgain}) => {
    const location = useLocation();
          const client_id = location?.pathname?.split('/')[2];
    const[editPrinterForm,setEditPrinterForm]=useState(false);
    const [loading,setLoading]=useState(false)//this api is only for to fetch again the products 
    const [clientProductId, setClientProductId] = useState();
    const[current, setCurrentData] = useState([]);
    const [currentPage,setCurrentPage]=useState(null);
    const [lastPage,setLastPage]=useState(null);
  

    const fetchDepartmentWiseProducts = async (currentDeptId) => {
         try {
            const id = currentDeptId;
            if(id){
            const productResp = await getDepartmentProductAPI(id,currentPage);
           setCurrentPage(productResp?.data?.Product?.current_page)
           setLastPage(productResp?.data?.Product?.last_page)
            setCurrentData(productResp?.data?.Product?.data);

            } else{
                // console.log("rrrRRR");
                setCurrentData(null);

            }
          
    
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };
    


    useEffect(()=>{
        setCurrentData(null);

    setLoading(true);
    // console.log("currentDepartmentId, branchId",currentDepartmentId, branchId);
            if(currentDepartmentId){
                // console.log("EEE");
                setCurrentData(null);
                const currentDeptId = currentDepartmentId;
                fetchDepartmentWiseProducts(currentDeptId);
    
            }else{
    
                setCurrentData(null);
    
            }
            setLoading(false);


    },[currentDepartmentId,fetchProductsAgain,editPrinterForm,currentPage])

    // Fetch data when client_id changes
    // useEffect(() => {
    //     fetchClientWiseProducts();
    // }, [client_id , fetchAgain]);
   
    
    // Log current after state updates
   

     
  return (
    <>
     <div className="w-full flex-1  ">
    



                     

                        <hr className="mx-2" />

                        {/* Table Section */}
                       {loading ? <>Fetching ...</> :  <div className="mx-2 overflow-x-auto">
                            {current && current.length > 0 ?
                              <table className="w-full min-w-max table-auto text-left">
                              <thead>
                                  <tr>
                                      {TECH_HEAD.map((head) => (
                                          <th
                                              key={head}
                                              className="border-blue-gray-100 border-b p-4 text-sm font-medium text-gray-700"
                                          >
                                              {head}
                                          </th>
                                      ))}
                                  </tr>
                              </thead>
                              <tbody>
                                  {current && current.map(({ product_name, product_image,client_product_id,barcode_number,  }, index) => {
                                      const isLast = index === current?.length - 1;
                                      const classes = isLast ? "p-4" : "p-4 border-b border-blue-gray-50";

                                      return (
                                          <tr
                                              // key={index}
                                              className="text-xs font-normal transition hover:bg-gray-50"
                                          >
                                              {/* <td className="px-3 py-2">{clientCode}</td> */}
                                              
                                              {/* <td className="px-3 py-2">{product_id}</td> */}
                                              <td className="px-3 py-2 whitespace-normal break-words">{product_name}</td>
                                              {/* <td className="px-3 py-2">{product_image}</td> */}

                                              <td className="px-3 py-2 align-middle ">
                                                  <div  className="flex justify-center items-center"> 
  <img 
      src={`${fielUrl}${product_image}`}  
      alt="Product"
      className="w-10 h-10 object-cover rounded-md" // Corrected size
  />
  </div>
</td>


                                            <td className='px-3 py-2 align-middle '>
                                                {barcode_number}
                                              </td>
                                            
                                              <td className="relative flex items-center justify-between gap-2 px-3 py-2">
                                                  <button  
                                                  onClick={()=>{setClientProductId(client_product_id);setEditPrinterForm(true)}}
                                                  // onClick={()=>setEditPrinterForm(true)}
                                                  className="rounded-full p-2 transition">
                                                          <EyeIcon className="h-4 w-4 text-gray-500" />
                                               </button>

                                              

 
                                              </td>
                                             
                                              <td>
                                                 <Link to={`/viewmaintainace/${client_product_id}`} className="text-primary">
   <button className="px-4 py-2 bg-[#36BFFA] text-white rounded-xl hover:bg-[#0086C9] transition">
     Service History
  </button>
</Link>
                                              </td>

                                              <td>
  <Link to={`/viewpreventive/${client_product_id}`} className="text-primary">
  <button className="px-4 py-2 bg-[#12B76A] text-white rounded-xl hover:bg-[#039855] transition">
    Preventive Tickets
  </button>
</Link>


                                              </td>
                                          </tr>
                                      );
                                  })}
                              </tbody>
                          </table>
                          : <>No printer found</>
                            }
                          
                        </div>}

                        {current && current.length > 0 && <div className="flex w-full items-end justify-end px-4 py-4">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={lastPage}
                                 onPageChange={(page) => setCurrentPage(page)}
                            />
                        </div>}
                        {/* Pagination */}
                        
                    </div>
                                    
<ViewPrinterDetails id={clientProductId} isOpen={editPrinterForm} setEditPrinterForm={setEditPrinterForm}/>
     
    </>
  )
}

export default ViewPrinters;
