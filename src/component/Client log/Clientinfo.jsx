import React, { useEffect, useState } from "react";
import { viewCurrentProduct } from "../../api_services/assignedProduct";
import { getClientDetailsAPI, getCurrentClientAPI } from "../../api_services/clientServices";
import { useLocation } from "react-router-dom";
import Loader from "../UiComponents/Loader";

const Clientinfo = ({ clientProductId,clientId,loader,fetchLog }) => {
  // State for storing fetched data
  // const location =useLocation();
  console.log("this is the client Id and clientProductID from ClientInfo Page ==>",clientId,clientProductId)
  // console.log("clientProductIdidid-->",clientProductId)
  const [clientName, setClientName] = useState("");
  const [address, setAddress] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [productName, setProductName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [pointOfContact, setPointOfContact] = useState("");
  const[clientInfo,setClientInfo]=useState({
    clientName:"",
    clientServiceAddress:"",
    clientBranch:"",
    clientDepartment:"",
    clientPocName:"",
    clientPocMobile:""

  })

  // API Call to Fetch Product Details
  const fetchproductdetail = async (clientProductId) => {
    try {
      console.log("Fetching details for client product ID:", clientProductId);

      const response = await viewCurrentProduct(clientProductId);
      // setClientInfo({clientBranch:response.data.branch.branch_name,clientName:response.data.client.client_name})
      
      console.log("API Response CLIENT DETAILS:::", response);

      if (!response.error) {



          const data = response?.data || {};
          
          // console.log("Full Response:", response);
        //   console.log("Client Name:", response?.data?.client?.client_name);
          
          
          setClientName(response?.client?.client_name || "N/A");
        setAddress(response?.client.client_service_address || "N/A");
        setDepartmentName(response?.department?.department_name || "N/A");
        setProductName(response?.product?.product_name || "N/A");
        setBranchName(response?.branch?.branch_name || "N/A");

        setPointOfContact(
          response?.department?.dpoc_name
            ? `${response.department.dpoc_name} - ${response.department.dpoc_mobile_number || "N/A"}`
            : "N/A"
        );
      } else {
        console.error("API Error:", response.error);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  useEffect(() => {
    if (clientProductId) {
      fetchproductdetail(clientProductId);
    }
  }, [clientId,clientProductId]);

  return (
    <div className=""> 
     {loader && (
 <div className="flex justify-center items-center min-h-screen w-full">
  <Loader />
</div>

)}

{
  loader==false && (
    <div  className={`flex flex-row shadow-xl rounded-lg p-4 mb-4   ${
      !clientProductId ? 'bg-gray-300 cursor-not-allowed' : 'bg-white'
    }`}>

      


      <div className={`w-[8%] text-center [writing-mode:vertical-rl]  rotate-180 ${
    !clientProductId ? 'bg-gray-300 cursor-not-allowed font-light text-gray-200 ' : 'font-bold'
  }`}  
               >
        
        
        
         CLIENTSDETAILS 
      
      
      </div>
      {/* first div ends here  */}

      <div   className={`w-5/6 grid grid-cols-2 p-4  ${
        !clientProductId ? 'bg-gray-300 cursor-not-allowed text-gray-200' : ''
  }`}> 
        <div class=" min-h-[60px] flex flex-col flex-start border-b border-r">
        <span className="text-gray-500 text-sm font-medium">  Client Name:</span>
          <p className=" text-gray-900 font-bold text-md" >{clientName}</p>

        </div>
        <div class=" min-h-[70px] flex flex-col flex-start text-white px-8 border-b border-r ">
          <span className="text-gray-500  font-medium text-sm">Branch:</span>
          <p className=" text-gray-900 font-bold text-md">{branchName}</p>

          </div>
          {/* <div class="col-span-2 h-[1px] bg-black"></div> */}
          <div class=" min-h-[60px] flex flex-col flex-start pt-2 border-r">
        <span className="text-gray-500 text-sm font-medium">  Address:</span>
          <p className=" text-gray-900 font-bold text-md" >{address}</p>

        </div>
        <div class=" min-h-[70px] flex flex-col flex-start text-white px-8 pt-2 border-r ">
          <span className="text-gray-500  font-medium text-sm">Department:</span>
          <p className=" text-gray-900 font-bold text-md">{departmentName}</p>

          </div>


      </div>

      <div className=" w-2/6 flex flex-col justify-center px-6">
      <span className="text-gray-500  font-medium text-sm" >POC Name / Number</span>  
  <span className="text-gray-900 font-bold text-sm">{pointOfContact}</span>
      </div>
  </div>
  )
}

    
  </div>

     
  );
};

export default Clientinfo;
