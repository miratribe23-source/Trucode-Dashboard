import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import countryList from "react-select-country-list"; // Using a package for country names
import { motion } from 'framer-motion';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { useLocalStorage } from '@uidotdev/usehooks';
import { fetchAMCDataClientProductWise, fetchBillHistoryClientProductWise } from '../../api_services/amcDetailsService';
import { containsClass } from '@syncfusion/ej2-base';
import { fielUrl } from '../../config/url';
import { fetchMaintenanceData } from '../../api_services/maintainceService';
import officebuilding from "../../assets/office-building.png";
import { format } from "date-fns";
import { FaCheck } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { MdExpandLess } from "react-icons/md";
import { MdExpandMore } from "react-icons/md";
import { AiOutlineInfoCircle } from "react-icons/ai";

import hub from "../../assets/hub.png";


import Amcpayment from './Amcpayment';

export const productmodel = [
    { name: "H9Trucode® LC2000 " },
    { name: "H9Trucode® LC2000 " },

];

const banks = ["Bank of America", "Chase Bank", "Wells Fargo", "Citibank", "HSBC"]; // Bank list

export const payment = [
    { name: "Cash " },
    { name: "Check" },
    { name: "UPI" },


];
const methods = [
    { id: "card", label: "Card", icon: "💳" },
    { id: "cash", label: "Cash", icon: "💵" },
    { id: "upi", label: "UPI", icon: "📱" },
    { id: "check", label: "Check", icon: "✅" },
];
const Amcstatusdetail = () => {
    const location=useLocation();

    const[clientProductId,setClientProductId]=useState("")
    const [clientAMCData,setClientAmcData]=useState(""); //this is the amc data
    const [maintaincePlan,setMaintaincePlan]=useState("")//this is for the dropdonw
    const[billHistory,setBillHistory]=useState(null);
   
    const [selectedPlan, setSelectedPlan] = useState("");
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const [amcDate,setAmcdate]=useState({amc_start_date:"",amc_end_date:""});
    const [isOpen, setIsOpen] = useState(false);  
     const [openIndex, setOpenIndex] = useState(null); // Track the open card
    
    

   
 

    const [isOpenpayment, setIsOpenpayment] = React.useState(false);
    // const [searchQuerypayment, setSearchQuerypayment] = useState('');

    
    const fetchClientProductInfo =async()=>{
        try {
            const response=await fetchAMCDataClientProductWise(clientProductId);
            console.log("here is your response bro",response);
            setClientAmcData(response.data)
            
        } catch (error) {
            console.log("this is the error",error)
            
        }

    }
    const fetchAmcPaymentHistory=async()=>{
      try {
        const response=await fetchBillHistoryClientProductWise(clientProductId);
         console.log("%555555555%55555555",response.data)
        
        setBillHistory(response.data.data)
        
      } catch (error) {
        
      }
    }
    const handlePlanTypeSelect = (type) => {
        console.log("thank you your plan type is",type)
        setIsDropDownOpen(false);
        setSelectedPlan(type)
    };

    const fetchAMCList=async()=>{
        try {
            const response=await fetchMaintenanceData();
            setMaintaincePlan(response.data)
        } catch (error) {
            
        }
    }

    useEffect(() => {
      const id = location.pathname.split("/")[2];
      setClientProductId(id);
    }, [location.pathname]); // runs only when pathname changes
  


    useEffect(()=>{
        fetchClientProductInfo();
        fetchAMCList();
        fetchAmcPaymentHistory();
    },[clientProductId])
console.log("0-000000000",clientProductId)
    return (
      <div className='w-full gap-6 py-6 '>  
        <div className='w-full flex flex-row justify-between gap-6 py-6 '>
            {/* this is for the product Info */}
            <div className='flex w-full flex-col gap-3 rounded-md bg-white shadow-2xl xl:w-[70%] border '>
            <div className="left-0 top-0 w-fit rounded-br-2xl bg-primary ">
            <p className="p-1 px-8 text-sm font-semibold text-white">PRINTER</p>
             </div>

                 <div className='flex flex-row w-full  justify-between '> 
                 <div className='w-[30%]   flex  flex-row justify-center items-center  '>
                                <img className='h-[55%] w-[80%]  rounded-lg  hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700' src={`${fielUrl}${clientAMCData?.product_image
}`} alt="prouduct image" />
                            </div>
                 <div className='w-[60%]  gap-y-2 mr-1 rounded-lg shadow-sm  text-left p-4 hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700  '>

  {/* ******************************* creating table here ***************************************** */}
                  <div className="w-full  ">
  <table className="w-full ">
    <thead>
      <tr>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">Printer Name</th>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">Printer Type Name</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="px-4 py-2 font-black text-[#000000]  border-r border-t">{clientAMCData?.product}</td>
        <td className="px-4 py-2  text-[#000000] font-black border-r border-t">{clientAMCData?.product_features?.product_type?.product_type_name}</td>
      </tr>
    </tbody>
  </table>
</div>
   {/********************************** creating table ends here  ******************************************* */}

   {/************************************* this is for the printer invoice number *********************************/}

                  <div className="flex w-full border mt-3  rounded-sm">
  <div className="bg-blue-500 text-white py-1 px-3  font-medium">
    Printer Invoice Number
  </div>
  <div className=" py-1 px-7 font-black text-black">
  {clientAMCData?.product_invoice_number}
  </div>
</div>

 {/*********************************** this is end of  printer invoice number ********************************************/}

 {/* *****************this is for the printer unique Number and printer purchase date ************************************* */}
 <div className="w-full mt-3">
  <table className="w-full border border-primary">
    <thead>
      <tr>
        <th className="text-left px-4 py-2 text-primary border-r border-primary ">
          Printer Unique Number
        </th>
        <th className="text-left px-4 py-2 text-gray-500 ">
          Printer Purchase Date
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="px-4 py-2 font-bold text-primary border-r border-primary">
        {clientAMCData?.unique_code}
        </td>
        <td className="px-4 py-2 font-black text-black">
        {clientAMCData?.purchase_date}
        </td>
      </tr>
    </tbody>
  </table>
</div>

 {/* *****************this is end of  printer unique Number and printer purchase date ************************************* */}

 {/* *****************this is for the printer Install  date ************************************* */}
 <div className="flex w-full border mt-3  rounded-sm">
  <div className="bg-blue-500 text-white py-1 px-7  font-medium">
    Printer Install Date
  </div>
  <div className=" py-1 px-7 font-black text-black">
  {clientAMCData?.installation_date}
  </div>
</div>

 {/* *****************this is end of  printer Install  date ************************************* */}

 {/* *****************this is for the printer warrenty Start Date ************************************* */}
 <div className="w-full mt-3">
  <table className="w-full ">
    <thead>
      <tr>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">Printer  <br />Warrenty Start Date</th>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">Printer <br /> Warrenty End Date</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="px-4 py-2 font-black text-black border-r border-t">{clientAMCData?.warranty_start_date}</td>
        <td className="px-4 py-2 font-black text-black border-r border-t">{clientAMCData?.warranty_end_date}</td>
      </tr>
    </tbody>
  </table>
</div>
 {/* *****************this is end of printer warrenty Start Date ************************************* */}
  {/*   *****************this is for Printer AMC Status ************************************* */}
  <div className="flex items-center justify-around  mt-3 w-full  rounded-xl px-3 py-1 space-x-2 text-gray-500">
      <div className='p-0 ml-3'>
      <AiOutlineInfoCircle className="h-5 w-5 text-red-500" />
      </div>
      <div className=' '><span>Printer Warrenty Status: </span>
      <span className="font-medium"> {clientAMCData?.warranty_status
      }</span></div>
      
    </div>

 {/*   ***************this is end of printer AMC Status ************************************* */}

  {/* *****************this is for the printer warrenty Start Date ************************************* */}
  <div className="w-full mt-3">
  <table className="w-full ">
    <thead>
      <tr>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">AMC Start Date</th>
        <th className="text-left px-4 py-2 text-gray-500 border-r border-t">AMC End Date</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="px-4 py-2 font-black text-black border-r border-t">{clientAMCData?.amc_start_date}</td>
        <td className="px-4 py-2 font-black text-black border-r border-t">{clientAMCData?.amc_end_date}</td>
      </tr>
    </tbody>
  </table>
</div>
 {/* *****************this is end of printer warrenty Start Date ************************************* */}

 {/*   *****************this is for Printer AMC Status ************************************* */}
 <div className="flex items-center justify-around  mt-3 w-full  rounded-xl px-3 py-1 space-x-2 text-gray-500">
      <div className='p-0 ml-3'>
      <AiOutlineInfoCircle className="h-5 w-5 text-red-500" />
      </div>
      <div className=' '><span>Printer AMC Status :</span>
      <span className="font-medium"> {clientAMCData?.amc_status}</span></div>
      
    </div>

 {/*   ***************this is end of printer AMC Status ************************************* */}






 
 
</div>

{/* this is the printer image here  */}
                           
                            </div>
{/*****************************  this is the section of  amc history of the product*********************************** */}
<div className='   h-[70%]  justify-center mb-3 ml-1 mr-1  '>
    <h2 className='font-medium text-gray m-1 text-primary' >Bill History</h2>

 
      <div>
         <div  className='flex whitespace-nowrap w-[710px] mx-auto  space-x-4 overflow-x-auto  mb-3 '>  

 
{
  billHistory && billHistory.length > 0?(
    billHistory.map((bilHistoryItem,index)=>(
      <div className="w-[330px] h-[80%] p-3 m-2 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 flex-shrink-0">
<div
  className="flex flex-col justify-center items-center cursor-pointer relative"
>
  {/* Icon Section */}
  <div className="relative flex items-center justify-center w-15 h-15 mb-3">
    <span className="absolute h-12 w-12 rounded-full bg-green-100 animate-ping"></span>
    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center z-10">
      <FaHistory className="text-white text-xl" />
    </div>
  </div>

  <h2 className="text-center font-bold">Rs.{bilHistoryItem?.amount
}</h2>

  <h2 className="text-sm mt-3">
    <span>Payment Date:</span> {bilHistoryItem?.payment_date}
  </h2>

  {/* Bottom right icon */}
 <div className="w-full flex justify-end mt-0">
  {openIndex === index ? (
    <MdExpandLess
      className="text-2xl text-gray-600 cursor-pointer"
      onClick={() => setOpenIndex(null)} // close current
    />
  ) : (
    <MdExpandMore
      className="text-2xl text-gray-600 cursor-pointer"
      onClick={() => setOpenIndex(index)} // open current
    />
  )}
</div>

</div>

 <div
  className={`overflow-hidden transition-all duration-500 ease-in-out ${
    openIndex === index ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
  } border-t pt-4 text-sm text-gray-700 space-y-2`}
>
  <div className="flex justify-between">
    <span className="font-medium">Invoice Number</span>
    <span>{bilHistoryItem?.invoice_number}</span>
  </div>
  {/* <div className="flex justify-between">
    <span className="font-medium">Maintaince Plan</span>
    <span>Platinum Plan</span>
  </div> */}
  <div className="flex justify-between">
    <span className="font-medium">AMC Start Date</span>
    <span>{bilHistoryItem?.client_product?.amc_start_date}</span>
  </div>
  <div className="flex justify-between">
    <span className="font-medium">AMC End Date</span>
    <span>{bilHistoryItem?.client_product?.amc_end_date}</span>
  </div>
  <div className="flex justify-between items-center">
    <span className="font-medium">Payment Status</span>
    {bilHistoryItem?.status === "payment complete" ? (
      <span className="text-green-600 flex items-center gap-1">
        <FaCheck className="text-green-500 h-6 w-6 rounded-full p-1 bg-green-200" size={14} />
        Success
      </span>
    ) : (
      <h4>-</h4>
    )}
  </div>
  {/* <div className="flex justify-between">
    <span className="font-medium">Renewed Amount</span>
    <span>2599</span>
  </div> */}
  {/* <div className="flex justify-between">
    <span className="font-medium">Discount</span>
    <span>Rs. 599</span>
  </div> */}
  <div className="flex justify-between font-semibold border-t pt-2">
    <span>Total Payment</span>
    <span>RS.{bilHistoryItem?.amount
}</span>
  </div>
</div>

</div>

      
    ))
  ):(
     <h2> no data found</h2>
  )
}
 
 





</div>
 
      </div>
      
    
  
     
  


 
</div>
{/*****************************  this is the end section of  amc history of the product*********************************** */}

{/* ****************************** this is for the maintaince section data***************************** */}



{/* ********************payment is here**************************** */}


    
                 </div>
            {/* this is for the client and branch Info  */}
            <div className='flex w-full flex-col gap-3 rounded-md bg-white spadow-2xl xl:w-[30%]  '>
                <div >
            <h2 className=" py-2 px-5 text-center text-lg font-bold text-white bg-primary rounded-medium ">CLIENT DETAILS</h2>
            <hr />
                </div>
                {/* this is client info details  */}
                   <div className="flex flex-col gap-3  px-5 py-4  ">
                   <div className="flex flex-row items-start gap-2">
                                                <img
                                                    src={officebuilding}
                                                    className="pt-1 ml-1"
                                                />
                                                <div className="flex flex-col gap-2">
                                                    <h2 className="px-4 mt-2  text-base  font-black"> <span className='font-bold '>{clientAMCData?.client}</span> </h2>
                                                    <h2 className="px-4 mt-2 text-base font-normal "> <span className='text-gray-500 font-bold'>AMC Status:</span> <span className='font-bold'>{clientAMCData?.client_amc_status}</span> </h2>
                                                    <h2 className="px-4 mt-2 text-base font-normal"> <span className='text-gray-500 font-bold'> Client Billing Address: </span><span className='font-bold'>{clientAMCData?.client_billing_address} </span> </h2>
                                                </div>
                                            </div>
                                            

                                           
                                        </div>
                                        <div className='px-5 border-t flex flex-col  '>
                                        <div className="left-0 top-0 w-fit px-2 ml-2 rounded-br-2xl bg-primary">
                                            <p className="p-1  text-sm font-semibold text-white px-8">REGISTRATION DETAILS</p>
                                        </div>
                                        <div className="flex flex-row items-start   gap-3 px-1  py-4 w-full">
                                                <img
                                                    src={officebuilding}
                                                    className="pt-1 ml-1"
                                                />
                                                <div className="flex flex-col gap-2 ">
                                                    <h2 className="px-4 mt-2 text-base font-normal"> <span className='text-gray-500 font-black'> PAN Number :</span> <span className='font-bold'>{clientAMCData?.client_pan}</span></h2>
                                                    <h2 className="px-4 mt-2 text-base font-normal"> <span className='text-gray-500 font-black'>  GST Number :</span > <span className='font-bold'> {clientAMCData?.client_gstin} </span> </h2>
                                                </div>
                                            </div>
                                             </div>
                                        
                                        <div className='px-3 border-t flex flex-col justify-center items-center '>
                                        <div className=" px-5 top-0 w-fit rounded-br-2xl bg-primary ">
                                            <p className="p-1 text-sm font-semibold text-white px-5">BRANCH & DEPARTMENMT</p>
                                        </div>
                                        <div className="flex flex-row items-start   gap-3 px-1 py-4 ">
                                                 <img 
                                                 src={hub} className="pt-1 ml-1" />

                                                <div className="flex flex-col gap-2  w-full">
                                                    <h2 className="px-4 mt-2 text-base font-normal"><span className='text-gray-500 font-bold'>Branch:</span> <span className='font-semibold'> <span className='font-bold'>{clientAMCData?.branch}</span> </span> </h2>

                                                    <h2 className="px-4 mt-2 text-base"> <span className='text-gray-500 font-bold text-medium'> Address :</span> <span className='font-semibold'>{clientAMCData?.branch_address} </span> </h2>
                                                    <h2 className="px-4 mt-2 text-base  "> <span className='text-gray-500 font-black '>Department:</span> <span className='font-bold'>{clientAMCData?.department} </span></h2>
                                                    
                                                </div>
                                            </div>
                                             </div>

                                             

                                             {/* client gst and pan number are here  */}
                                             

            </div>


        </div>
        {/* amc payment is hesre  */}
        <Amcpayment clientProductId={clientProductId}/>   
        </div>
    )
}

export default Amcstatusdetail

                    