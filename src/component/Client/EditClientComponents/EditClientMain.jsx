import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { editClientAPI, getCurrentClientAPI } from '../../../api_services/clientServices';
import EditBasicClientInfo from './EditBasicClientInfo';
import EditClientBillingAddress from "./EditClientBillingAddress"
import EditClientServiceAddress from "./EditClientServiceAddress"
import EditPurchaseManagerAndClientAdmin from './EditPurchaseManagerAndClientAdmin';
import { motion, useAnimation } from "framer-motion";
import { GrNext, GrPrevious } from "react-icons/gr";
import Swal from "sweetalert2";

const EditClientMain = () => {
    const navigate=useNavigate()
    const path=useLocation("");
    const clientId=path.pathname.split('/')[3];
    const [formData,setFormData]=useState({});
   const [currentStep,setCurrentstep]=useState(0);
       const [errors, setErrors] = useState({});
       const [basicInfoError, setBasicInfoError] = useState({});
   const [clientBillingInfoError, setClientBillingInfoError] = useState({});
   const [serviceInfoError, setServiceInfoError] = useState({});
   const[purchaseAdminError,setPurchaseAdminError]=useState({});
   const [client,setClient] = useState();


    const steps=[
        {  component:<EditBasicClientInfo data={client} setData={setClient} errors={errors} />  ,label: "Basic Client Information" },
         {  component:<EditClientBillingAddress data={client} setData={setClient}  errors={errors} /> ,label: "Client Billing Information" },
          {  component:<EditClientServiceAddress data={client} setData={setClient}  errors={errors} /> ,label: "Basic Service  Information" },
           {  component:<EditPurchaseManagerAndClientAdmin data={client} setData={setClient}  errors={errors} /> ,label: "Purchase Manager and Client Admin Information" },
    
    
    ];
const validateBasicErrors = () => {
  const {
    client_name,
    poc_name,
    poc_mobile_number,
    poc_email
  } = client;

  let basicErrors = {};

  if (!client_name.trim()) {
    basicErrors.client_name = "Company name is required.";
  }

  if (!poc_name.trim()) {
    basicErrors.poc_name = "Owner name is required.";
  }

  if (!poc_mobile_number.trim()) {
    basicErrors.poc_mobile_number = "Owner mobile is required.";
  } else if (!/^\d{10}$/.test(poc_mobile_number)) {
    basicErrors.poc_mobile_number = "Mobile number must be exactly 10 digits.";
  }

  if (!poc_email.trim()) {
    basicErrors.poc_email = "Owner email is required.";
  } else if (!/\S+@\S+\.\S+/.test(poc_email)) {
    basicErrors.poc_email = "Invalid email format.";
  }
setBasicInfoError(basicErrors);
console.log("pppppp",basicErrors)
setErrors((prev) => ({
  ...prev,
  ...basicErrors
}));
  return basicErrors; // return object with errors for this step
};
const validateBillingError = () => {
  const { client_billing_address, billing_city, billing_state } = client;

  let billingErrors = {};
  
  if(client_billing_address){
     if (!client_billing_address.trim()) {
    billingErrors.client_billing_address = "Billing address is required.";
  }

  }
 

  if(billing_city){
     if (!billing_city.trim()) {
    billingErrors.billing_city = "Billing city is required.";
  }

  }
 
if(billing_state){
  if (!billing_state.trim()) {
    billingErrors.billing_state = "Billing state is required.";
  }

}
  
setClientBillingInfoError(billingErrors);

  setErrors((prevErrors) => ({
    ...prevErrors,
    ...billingErrors
  }));
  return billingErrors;
};

const validateServiceError = () => {
  const {
    client_service_address,
    service_city,
    service_state
  } = client;

  let serviceErrors = {};

  if(client_service_address){
     if (!client_service_address.trim()) {
    serviceErrors.client_service_address = "Service address is required.";
  }

  }
 
if(service_city){
  if (!service_city.trim()) {
    serviceErrors.service_city = "Service city is required.";
  }

}
  
if(service_state){
   if (!service_state.trim()) {
    serviceErrors.service_state = "Service state is required.";
  }

}

 

setServiceInfoError(serviceErrors);;
  setErrors((prev) => ({
    ...prev,
    ...serviceErrors
  }));

  return serviceErrors;
};
const validatePurchaseManagerAndClientAdminError = () => {
  const {
    purchase_manager_name,
    purchase_manager_mobile,
    purchase_manager_email,
    client_admin,
    admin_mobile_number,
    admin_email,
    gst_no,
    pan_no,
    amc_status,
    password,
    password_confirmation
  } = client;

  let purchaseAdminErrors = {};

  // Purchase Manager Name
  if (!purchase_manager_name.trim()) {
    purchaseAdminErrors.purchase_manager_name = "Purchase manager name is required.";
  }

  // Purchase Manager Mobile
  if (!purchase_manager_mobile.trim()) {
    purchaseAdminErrors.purchase_manager_mobile = "Purchase manager mobile is required.";
  } else if (!/^\d{10}$/.test(purchase_manager_mobile)) {
    purchaseAdminErrors.purchase_manager_mobile = "Mobile number must be exactly 10 digits.";
  }

  // Purchase Manager Email
  if (!purchase_manager_email.trim()) {
    purchaseAdminErrors.purchase_manager_email = "Purchase manager email is required.";
  } else if (!/\S+@\S+\.\S+/.test(purchase_manager_email)) {
    purchaseAdminErrors.purchase_manager_email = "Invalid email format.";
  }

  // Client Admin
  if (!client_admin.trim()) {
    purchaseAdminErrors.client_admin = "Client admin name is required.";
  }

  // Admin Mobile Number
  if (!admin_mobile_number.trim()) {
    purchaseAdminErrors.admin_mobile_number = "Admin mobile number is required.";
  } else if (!/^\d{10}$/.test(admin_mobile_number)) {
    purchaseAdminErrors.admin_mobile_number = "Mobile number must be exactly 10 digits.";
  }

  // Admin Email
  if (!admin_email.trim()) {
    purchaseAdminErrors.admin_email = "Admin email is required.";
  } else if (!/\S+@\S+\.\S+/.test(admin_email)) {
    purchaseAdminErrors.admin_email = "Invalid email format.";
  }

  // GST Number (15 alphanumeric characters)
//   if (!gst_no.trim()) {
//     purchaseAdminErrors.gst_no = "GST number is required.";
//   } else if (!/^[0-9A-Z]{15}$/.test(gst_no)) {
//     purchaseAdminErrors.gst_no = "GST number must be exactly 15 alphanumeric characters.";
//   }

  // PAN Number (10 alphanumeric characters)
//   if (!pan_no.trim()) {
//     purchaseAdminErrors.pan_no = "PAN number is required.";
//   } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan_no)) {
//     purchaseAdminErrors.pan_no = "Invalid PAN number format.";
//   }

  // AMC Status
  if (!amc_status.trim()) {
    purchaseAdminErrors.amc_status = "AMC status is required.";
  }

  // Password
  if (!password.trim()) {
    purchaseAdminErrors.password = "Password is required.";
  } else if (password.length < 6) {
    purchaseAdminErrors.password = "Password must be at least 6 characters.";
  }

  // Confirm Password
  if (!password_confirmation.trim()) {
    purchaseAdminErrors.password_confirmation = "Password confirmation is required.";
  } else if (password !== password_confirmation) {
    purchaseAdminErrors.password_confirmation = "Passwords do not match.";
  }
  // Optional: also store in its own state
  setPurchaseAdminError(purchaseAdminErrors);

  // Update global errors
  setErrors((prev) => ({
    ...prev,
    ...purchaseAdminErrors
  }));



  return purchaseAdminErrors;
};



    const nextStep=()=>{
    if(currentStep<steps.length){
setCurrentstep(currentStep+1);        
    }
}

const prevStep=()=>{
    if(currentStep>0){
        setCurrentstep(currentStep-1);
    }
}

const removeDataFromFormData=()=>{
    setFormData({
          gst_no: "",
    client_name: "",
    poc_name: "",
    poc_mobile_number: "",
    poc_email: "",
    pan_no: "",

    client_billing_address: "",
    billing_city: "",
    billing_state: "",
    billing_pincode: "",
    billing_address_latitude: "",
    billing_address_longitude: "",

    client_service_address: "",
    service_city: "",
    service_state: "",
    service_pincode: "",
    service_address_latitude: "",
    service_address_longitude: "",

    purchase_manager_name: "",
    purchase_manager_email: "",
    purchase_manager_mobile: "",

    client_admin: "",
    admin_mobile_number: "",
    admin_email: "",

    amc_status: "",

    password: "",
    password_confirmation: "",

    status: 1

    })
}
const handleSubmit = async (e) => {
    e.preventDefault();
 
     validateBasicErrors();
     validateBillingError();
     validateServiceError();
     validatePurchaseManagerAndClientAdminError();;
     console.log("basic error 0000",basicInfoError)
    // Only proceed if form is valid
    // if (!validateForm()) {
    //     return;
    // }
  console.log("final errors of basic clinet info+++++",errors);


    try {
      console.log("wwwwwwwwwwwwwwwww",client)
        const response = await editClientAPI(client,clientId);
        console.log("Your API response -->", response);

        if (response.status === 200) {
            Swal.fire({
    icon: 'success',
    title: 'Success!',
    text: 'Client updated successfully',
    confirmButtonColor: '#3085d6',
    confirmButtonText: 'OK'
  });

            removeDataFromFormData(); // Clear form 
            navigate(-1);       
        } else {
            // If API responded but not with 201
            Swal.fire({
                icon: 'error',
                title: 'Failed to Add Client',
                text: 'An error occurred while trying to add the client. Please try again.',
                confirmButtonColor: '#d33'
            });
        }
    } catch (error) {
        // If API call fails
        Swal.fire({
            icon: 'error',
            title: 'Failed to Add Client',
            text: 'An error occurred while trying to add the client. Please try again.',
            confirmButtonColor: '#d33'
        });
        console.error("API error:", error);
    }
};

// fetch the current client information
const fetchCurrentClientFromServer=async()=>{
    const response=await getCurrentClientAPI(clientId);
    console.log("fetching respinse of client++++++++++++", response.data);
    setClient(response.data)
}

useEffect(()=>{
fetchCurrentClientFromServer();
},[])
  return (
      <div className="flex flex-col items-center w-full">
              <div className="w-full sm:w-[70%] mx-auto mt-4 mb-6 relative">
                             <div className="relative w-full flex items-center">
                                 <div className="absolute w-full h-[1.5px] bg-gray-300 rounded-full"></div>
                                 <motion.div
                                     className="absolute h-[1.5px] bg-gradient-to-r from-primary_light to-primary rounded-full"
                                     style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                                     initial={{ width: 0 }}
                                     animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                                     transition={{ duration: 0.5 }}
                                 ></motion.div>
             
                                 {/* Step Circles */}
                                 <div className="relative flex justify-between w-full">
       {steps.map((_, index) => (
         <div
           key={index}
           onClick={() => setCurrentstep(index)}
           className="cursor-pointer relative flex flex-col items-center"
         >
            <div className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-semibold transition-all
       ${
         (index === 0 && Object.keys(basicInfoError).length > 0) ||
         (index === 1 && Object.keys(clientBillingInfoError).length > 0) ||
         (index===2 && Object.keys(serviceInfoError).length>0) ||
         (index===3 && Object.keys(purchaseAdminError).length>0)
           ? 'bg-red-500'
           : currentStep >= index
           ? 'bg-primary'
           : 'bg-gray-300'
       }
     `}>
       {index + 1}
     </div>
     
         </div>
       ))}
     </div>
     
                                 
                             </div>
             
                             {/* Step Labels */}
                             <div className="flex justify-between text-white font-semibold mt-2">
                                 {steps.map((step, index) => (
                                     <div key={index} className={`text-xs text-center w-12 ${currentStep === index ? "text-primary font-bold" : "text-gray-400"}`}>
                                         {step.label}
                                     </div>
                                 ))}
                             </div>
                 </div>
     
                 
                             {/* Form Scrollable Section */}
                             <div className="w-full px-4  py-6">
                                 <div className='w-full bg-white pb-6 px-6 shadow-lg overflow-y-hidden rounded-lg flex flex-col items-start'>
                                     <div className="w-full flex items-center justify-between sticky top-0 z-10 bg-white pt-6">
                                         <h2 className="mb-5 text-xl font-medium text-gray-800">{steps[currentStep].label}</h2>
                 
                                         <div className="flex justify-between items-center gap-2">
                                             {currentStep !== 0 && (
                                                 <button className="flex w-full items-center gap-1 rounded-md bg-gray-200 px-2 py-1 text-sm text-gray-500 transition-all hover:shadow-xl sm:w-auto"
                                                     onClick={prevStep}>
                                                     <GrPrevious /> Prev
                                                 </button>
                                             )}
                 
                                             <button className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-sm text-white transition-all hover:shadow-xl sm:w-auto"
                                                 onClick={currentStep === steps.length - 1 ? handleSubmit : nextStep}>
                                                 {currentStep === steps.length - 1 ? "Submit" : <>Next <GrNext /></>}
                                             </button>
                                         </div>
                                     </div>                                                                                                   
                 
                                     {steps[currentStep].component}
                                 </div>
                             </div>
     
                           
      
     
         </div>
  )
}

export default EditClientMain
