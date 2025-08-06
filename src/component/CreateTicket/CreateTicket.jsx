import React, { useEffect, useRef, useState } from "react";
import { fetchClientData, fetchClientDataForFilterDashboard, getClientDetailsAPI } from "../../api_services/clientServices";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { motion } from "framer-motion";
import { getBranchWiseDepartments, getClientBranchesAPI, getDepartmentwiseProducts } from "../../api_services/departmentService";
import { getAllProductsAPI, getClientPrinterData, getProductAMCStatus } from "../../api_services/productService";
import { getAllIssuesAPI } from "../../api_services/issueService";
import { getAllServices, getAllServicesForDropDown } from "../../api_services/serviceService";
import { addTicketAPI, getAllTicketTypes, getAllTicketTypesForFilter } from "../../api_services/ticketService";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
const CreateTicket = () => {
 const scrollRef = useRef(null);
const navigate=useNavigate();
const [dropDownOpen, setIsDropDownOpen] = useState(false);
const [branches, setBranches] = useState();
const [departments, setDepartments] = useState();
const [products, setProducts] = useState();
const [issues, setIssues] = useState();
const [services, setServices] = useState();
const [subService, setSubService] = useState();
const [selectedService, setSelectedService] = useState("");
const [selectedSubService, setSelectedSubService] = useState();
const [selectedProduct, setSelectedProduct] = useState("");
const [selectedDepartment, setSelectedDepartment] = useState("");
const [selectedBranch, setSelectedBranch] = useState("");
const [selectedClient, setSelectedClient] = useState("");
const [selectedIssue, setSelectedIssue] = useState("");
const [selectedAmcStatus, setSelectedAmcStatus] = useState();
const [searchQuery, setSearchQuery] = useState("");
const [clientData, setClientsData] = useState();
const [uniqueCode, setUniqueCode] = useState();
const [productInvoiceNumber, setProductInvoiceNumber] = useState();
const [branchAddress,setBranchAddress]=useState("");
const [errors, setErrors] = useState({});
const [errorLogImages,setErrorLogImages]=useState([]);
const [viewErrorLogImages,setViewErrorLogImages]=useState([])
const [damagePrinterImage,setDamagePrinterImages]=useState([]);
const [viewDamageImages,setViewDamageImages]=useState([]);
const [uploadedFile, setUploadedFile] = useState(null);
const [tikcetTypes, setTicketTypes] = useState([]);
const [selectedTicketType, setSelectedTicketType] = useState(null);



const validateForm = () => {
    let newErrors = {};
    if (!selectedClient) newErrors.client_id = "Client is required";
    if (!selectedBranch) newErrors.branch_id = "Branch is required";
    if (!selectedDepartment) newErrors.department_id = "Department is required";
    if (!selectedProduct) newErrors.client_product_id = "Product is required";
    // if (!selectedSubService) newErrors.service_subtype_id = "Service Subtype is required";
    if (!selectedIssue) newErrors.issue_id = "Issue is required";
    if (!uniqueCode) newErrors.unique_code = "Unique Code is required";
    if (!selectedAmcStatus) newErrors.amc_status = "AMC Status is required";
    if (!productInvoiceNumber) newErrors.product_invoice_number = "Invoice Number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};

const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      const updatedStep = { ...issueDescription, issue_image: file };
      setIssueDescription(updatedStep);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageChange = (event) => {
    
    const files = Array.from(event.target.files); // Get all files
    setErrorLogImages(files)
    const imageUrls = files.map(file => URL.createObjectURL(file)); // Convert File to URL
    setViewErrorLogImages(prev => [...prev, ...imageUrls]); // Store the URLs
  }

//   this is for the handle damage printer iamge 
const handleDamagePrinterImageChange = (event) => {
    
    const files = Array.from(event.target.files); // Get all files
    setDamagePrinterImages(files)
    const imageUrls = files.map(file => URL.createObjectURL(file)); // Convert File to URL
    setViewDamageImages(prev => [...prev, ...imageUrls]); // Store the URLs
  }



  const removeImgFromSelected=(index)=>{
    console.log("removing image numer",index);
    errorLogImages.splice(index, 1);

  }
  const removeDamagePrinterImgFromSelected=(index)=>{
    console.log("removing image numer",index);
    damagePrinterImage.splice(index, 1);

  }
   // Handle file upload (video)
   const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setUploadedFile(file);
    setStepData((prev) => ({ ...prev, issue_step_video: file }));
    updateStep(index, { ...stepData, issue_step_video: file });
  };

  

const handleSubmit = async () => {
    // if (!validateForm()) return;
    
    const user = JSON.parse(localStorage.getItem("user"));
    const data = {
        client_id: selectedClient?.id,
        branch_id: parseInt(selectedBranch),
        department_id: parseInt(selectedDepartment),
        client_product_id: parseInt(selectedProduct),
        service_subtype_id: parseInt(selectedSubService)|| 1,
        ticket_type_id:parseInt(selectedTicketType),
        raised_by: "Admin",
        unique_code: uniqueCode,
        client_address: branchAddress?.branch_address, 
        amc_status: selectedAmcStatus,
        ticket_status: "New",
    };
    
    console.log("Creating your ticket bro Data:", data);
    try {
        const response = await addTicketAPI(data);
        // const response={}
        console.log("Ticket Created:", response.data);
        if (response.status == 201) {
            Swal.fire({
                title: `Success`,
                text: "Ticket Added Successfully",
                icon: "success",
                draggable: true,
            });
            navigate('/ticket');
        } else {
            Swal.fire({
                text: "An error occurred while creating the ticket.",
                icon: "error",
                draggable: true,
            });
        }
    } catch (error) {
        console.error("Error submitting ticket:", error);
    }
};
    const fetchCData = async () => {
        try {
            const response = await fetchClientDataForFilterDashboard();
            console.log("Response---->  ", response.data);
            setClientsData(response.data);
        } catch (err) {
            console.log("Error : ", err);1
        }
    };
    const fetchIssuesAPI = async () => {
        const response = await getAllIssuesAPI();
        if (response.status == 200) {
            console.log("ISSUE Response", response.data);
            setIssues(response.data);
        }
    };
    const fetchAllServices = async () => {
        try {
            const response = await getAllServicesForDropDown();

            if (response.status === 200) {
                setServices(response.data.service_types);
            }
        } catch (error) {
            console.error("Error fetching services:", error);
        }
    };

    const fetchClientDetail = async (selectedClient) => {
        try {
            const client_id = selectedClient.id;
            const response = await getClientDetailsAPI(client_id);
            console.log("Response client details", response.data);
        } catch (err) {
            console.log("Error : ", err);
        }
    };

    const fetchBranches = async (selectedClient) => {
        try {
            const client_id = selectedClient.id;
            const response = await getClientBranchesAPI(client_id); // Replace with your API
            console.log("Client Branches", response.data.branches);
            setBranches(response.data.branches);
        } catch (error) {
            console.error("Error fetching branches:", error);
        }
    };
    const fetchDepartments = async (selectedBranch) => {
        console.log("yoour branch id is here", selectedBranch);
        if (selectedBranch) {
            try {
                const response = await getBranchWiseDepartments(selectedBranch);
                setDepartments(response.data.department);
            } catch (error) {
                console.error("Error fetching departments:", error.message);
            }


            const branchAdd = selectedClient?.branches?.find(
                (branch) => String(branch.id) === String(selectedBranch)
              );
              
              setBranchAddress(branchAdd)
        }
    };
    const fetchProducts = async (selectedClient) => {
        console.log("yoour department id is here", selectedClient);
        if (selectedClient) {
            try {
                const client_id = selectedClient.id;
                const response = await getClientPrinterData(client_id);
                console.log("respfor products", response.data);
                setProducts(response.data.products || []);
            } catch (error) {
                console.error("Error fetching departments:", error.message);
            }
        }
    };

    const fetchAMCProduct = async(selectedProduct) =>{
        console.log("Selected Product",selectedProduct);
        const response = await getProductAMCStatus(selectedProduct);
        console.log("AMC PRODUCT", response.data);
        setUniqueCode(response.data.unique_code);
        setSelectedAmcStatus(response.data.amc_status);
        setProductInvoiceNumber(response.data.product_invoice_number);
    }
    const fetchTicketTypes=async()=>{
        try {
            const response=await getAllTicketTypesForFilter();
            if(response.status==200){
                setTicketTypes(response.data)
            }
            console.log("aaaaaaaaaaa",response.data);
            
        } catch (error) {
            
        }
    }

    console.log("SelectedIusse", selectedIssue, subService);
    useEffect(() =>{
        fetchAMCProduct(selectedProduct);
    },[selectedProduct])
    useEffect(() => {
    }, [selectedDepartment]);
    useEffect(() => {
        fetchDepartments(selectedBranch);
    }, [selectedBranch]);
    useEffect(() => {
        fetchBranches(selectedClient);
        fetchProducts(selectedClient);
    }, [selectedClient]);
    useEffect(() => {
        console.log("Select Client", selectedClient);
        fetchClientDetail(selectedClient);
    }, [selectedClient]);
    useEffect(() => {
        fetchCData();
        fetchIssuesAPI();
        fetchTicketTypes();
         fetchAllServices();

       
    }, []);
    console.log("serachquery---",searchQuery)
     
    return (
        <div className="mx-auto mb-6 mt-4 w-full shadow-xl">
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex w-full flex-wrap items-center justify-between rounded-t-lg bg-white/10 p-6 shadow-lg backdrop-blur-md">
                <div className="flex flex-col items-start gap-1 text-black">
                    <p className="xs:text-xl text-lg font-normal sm:text-xl">Raise New Ticket</p>
                </div>
                <div className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row sm:gap-4">
                    <button onClick={()=>{navigate('/ticket')}} className="flex w-full items-center gap-1 rounded-md bg-blue-100 px-4 py-2 text-sm text-primary transition-all hover:shadow-xl sm:w-auto">
                        Back
                    </button>
                    <button
                        onClick={() => handleSubmit()}
                        className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                    >
                        Submit
                    </button>
                </div>
            </div>
            <div className="space-y-4 rounded-b-lg bg-white px-12 py-4">
                <form
                    className="relative space-y-4"
                    // onSubmit={handleSubmit}
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Label */}
                        <div className="text-gray-600">
                            <label className="block text-sm text-gray-600">Client</label>

                            {/* Dropdown Button */}
                            <button
                                type="button"
                                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                                onClick={() => setIsDropDownOpen(!dropDownOpen)}
                            >
                                {selectedClient ? selectedClient.client_name : "Selected Client"}
                                {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                            </button>

                            {/* Dropdown List */}
                            {dropDownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ type: "spring", stiffness: 150 }}
                                    className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                                >
                                    {/* Search Field */}
                                    <input
                                        type="text"
                                        placeholder="Search..."
                                        className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <div
                                        className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                        onClick={() => {
                                            // setFormData({ ...formData, district: "" });
                                            setSelectedClient(null);
                                            setIsDropDownOpen(false);
                                            setSearchQuery("");
                                        }}
                                    >
                                        Select Client
                                    </div>
                                   
                                    {clientData.length > 0 ? (
                                        clientData .filter(client =>
        client.client_name.toLowerCase().includes(searchQuery.toLowerCase())
    ).map((client) => (
                                            <div
                                                key={client}
                                                className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                                onClick={() => {
                                                    setIsDropDownOpen(false);
                                                    setSearchQuery("");
                                                    console.log("Client", client);
                                                    setSelectedClient(client);
                                                }}
                                            >
                                                {client.client_name}
                                            </div>
                                        ))
                                    ) : (
                                        <p className="px-3 py-2 text-sm text-gray-500">No results found</p>
                                    )}
                                </motion.div>
                            )}
                         {errors.client_id && <p className="text-red-500">{errors.client_id}</p>} 

                        </div>
                        <div>
                            <label className="block text-sm text-gray-700">Branch</label>
                            <select
                                name="branch_id"
                                value={selectedBranch}
                                onChange={(e) => {
                                    setSelectedBranch(e.target.value);
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Branch</option>
                                {branches?.map((branch) => (
                                    <option
                                        key={branch.id}
                                        value={branch.id}
                                    >
                                        {branch.branch_name}
                                    </option>
                                ))}
                            </select>
                            {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>} 

                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm text-gray-700">Departments</label>
                            <select
                                name="department_id"
                                value={selectedDepartment}
                                onChange={(e) => {
                                    setSelectedDepartment(e.target.value);
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Department</option>
                                {departments?.map((department) => (
                                    <option
                                        key={department.id}
                                        value={department.id}
                                    >
                                        {department.department_name}
                                    </option>
                                ))}
                            </select>
                            {errors.department_id && <p className="text-red-500">{errors.department_id}</p>} 
                            {/* {errors.branch_id && <p className="text-red-500">{errors.branch_id}</p>} */}
                        </div>
                        <div>
                            <label className="block text-sm text-gray-700">Product</label>
                            <select
                                name="product_id"
                                value={selectedProduct}
                                onChange={(e) => {
                                    setSelectedProduct(e.target.value);
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Product</option>
                                {products?.map((pr) => (
                                    <option
                                        key={pr.id}
                                        value={pr.id}
                                    >
                                        {pr.product.product_name}
                                    </option>
                                ))}
                            </select>
                            {errors.client_product_id && <p className="text-red-500">{errors.client_product_id}</p>}
                        </div>
                    </div>
                    {/* <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm text-gray-700">Issue</label>
                            <select
                                name="issue_id"
                                value={selectedIssue}
                                onChange={(e) => {
                                    setSelectedIssue(e.target.value);
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Issue</option>
                                {issues?.map((issue) => (
                                    <option
                                        key={issue.id}
                                        value={issue.id}
                                    >
                                        {issue.issue_title}
                                    </option>
                                ))}
                            </select>
                            {errors.issue_id && <p className="text-red-500">{errors.issue_id}</p>} 

                        </div>

                        {/* Display Issue Description */}
                        <div>
                            {selectedIssue && (
                                <>
                                    <label className="block text-sm text-gray-700">Issue Description</label>
                                    <input
                                        type="text"
                                        value={issues.find((issue) => issue.id == selectedIssue)?.issue_description || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>
                    {/* </div> */}
                    
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm text-gray-700">Services</label>
                            <select
                                name="service_id"
                                value={selectedService}
                                onChange={(e) => {
                                    console.log("E", e.target.value);
                                    setSelectedService(e.target.value);
                                    setSelectedSubService(""); // Reset sub-service selection
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Service</option>
                                {services?.map((service) => (
                                    <option
                                        key={service.id}
                                        value={service.id}
                                    >
                                        {service.type_of_service}
                                    </option>
                                ))}
                            </select>
                            {errors.service_subtype_id && <p className="text-red-500">{errors.service_subtype_id}</p>} 
  
                        </div>

                        {/* Display Sub-Service Dropdown */}
                        <div>
                            {selectedService && (
                                <>
                                    <label className="block text-sm text-gray-700">Sub Service</label>
                                    <select
                                        name="sub_service_id"
                                        value={selectedSubService}
                                        onChange={(e) => {
                                            console.log("E", e.target.value);
                                            setSelectedSubService(e.target.value);
                                        }}
                                        className="w-full rounded border border-gray-300 p-1.5"
                                    >
                                        <option value="">Select Sub-Service</option>
                                        {services
                                            .find((service) => service.id == selectedService)
                                            ?.sub_services?.map((sub_service) => (
                                                <option
                                                    key={sub_service.id}
                                                    value={sub_service.id}
                                                >
                                                    {sub_service.sub_service_name}
                                                </option>
                                            ))}
                                    </select>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-sm text-gray-700"> Select Tickete Type</label>
                            <select
                                name="service_id"
                                value={selectedTicketType}
                                onChange={(e) => {
                                    setSelectedTicketType(e.target.value);
                                    // setSelectedSubService(""); // Reset sub-service selection
                                }}
                                className="w-full rounded border border-gray-300 p-1.5"
                            >
                                <option value="">Select Tickete Type</option>
                                {tikcetTypes?.map((type) => (
                                    <option
                                        key={type.id}
                                        value={type.id}
                                    >
                                        {type.name}
                                    </option>
                                ))}
                            </select>
                            {errors.service_subtype_id && <p className="text-red-500">{errors.service_subtype_id}</p>} 
  
                        </div>
                        </div>










                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        {selectedAmcStatus && (
                                <>
                                    <label className="block text-sm text-gray-700">AMC Status</label>
                                    <input
                                        type="text"
                                        value={selectedAmcStatus || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>
                        <div>
                        {uniqueCode && (
                                <>
                                    <label className="block text-sm text-gray-700">Unique Code</label>
                                    <input
                                        type="text"
                                        value={uniqueCode || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>

                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                        {productInvoiceNumber && (
                                <>
                                    <label className="block text-sm text-gray-700">Product Invoice Number</label>
                                    <input
                                        type="text"
                                        value={productInvoiceNumber || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>

                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        {departments && (
                                <>
                                    <label className="block text-sm text-gray-700">POC Name</label>
                                    <input
                                        type="text"
                                        value={departments[0]?.dpoc_name || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>
                        <div>
                        {departments && (
                                <>
                                    <label className="block text-sm text-gray-700"> POC Mobile</label>
                                    <input
                                        type="text"
                                        value={departments[0]?.dpoc_mobile_number || ""}

                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>

                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    
                        <div>
                        {selectedClient && (
                                <>
                                    <label className="block text-sm text-gray-700">Client Service Address</label>
                                    <input
                                        type="text"
                                        value={branchAddress?.branch_address || ""}
                                        readOnly
                                        className="w-full rounded border border-gray-300 bg-gray-100 p-1.5"
                                    />
                                </>
                            )}
                        </div>

                    </div>

                           {/* image section for testing */}
                         

{/* ***********************************this is for the Damage Printer Images*****************************  */}


 {/* image section for testing */}
  

{/* this is for trouble shoot video */}
 

                </form>
            </div>
        </div>
    );
};

export default CreateTicket;
