import React, { useEffect, useState } from "react";
import { viewCurrentProduct } from "../../../api_services/assignedProduct";

const Clientinfo = ({ clientProductId }) => {
  // State for storing fetched data
  const [clientName, setClientName] = useState("");
  const [address, setAddress] = useState("");
  const [departmentName, setDepartmentName] = useState("");
  const [productName, setProductName] = useState("");
  const [branchName, setBranchName] = useState("");
  const [pointOfContact, setPointOfContact] = useState("");

  // API Call to Fetch Product Details
  const fetchproductdetail = async () => {
    try {
      console.log("Fetching details for client product ID:", clientProductId);

      const response = await viewCurrentProduct(clientProductId);
      console.log("API Response:", response);

      if (!response.error) {



          
          
          
          
          setClientName(response?.client?.client_name || "N/A");
        setAddress(response?.client?.client_service_address || "N/A");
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

  // Fetch data on component mount or when clientProductId changes
  useEffect(() => {
    if (clientProductId) {
      fetchproductdetail();
    }
  }, [clientProductId]);

  return (
    <div className=" flex flex-row shadow-xl rounded-lg p-4 mb-4 bg-white ">
    <div className=" w-[8%] text-center [writing-mode:vertical-rl] font-bold rotate-180
    ">
      
      
      
       CLIENTSDETAILS 
    
    
    </div>
    {/* first div ends here  */}

    <div className=" w-5/6  grid grid-cols-2  w-65  p-4" > 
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
    <span className="text-gray-500  font-medium text-sm" >POC Name -  Number</span>  
<span className="text-gray-900 font-bold text-sm">{pointOfContact}</span>
    </div>
</div>
  );
};

export default Clientinfo;
