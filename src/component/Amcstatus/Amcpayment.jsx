import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import countryList from "react-select-country-list"; // Using a package for country names
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';
import { motion } from 'framer-motion';
import { fetchMaintenanceData } from '../../api_services/maintainceService';
import { CiCreditCard2 } from "react-icons/ci";
import { BsCashCoin } from "react-icons/bs";
import { CiMobile3 } from "react-icons/ci";
import { format } from 'date-fns';
import cheque from "../../assets/cheque.jpg"
import Swal from 'sweetalert2';
import { useTabs } from '@material-tailwind/react';
import { renewAMC } from '../../api_services/amcServices';
export const productmodel = [
  { name: "H9Trucode® LC2000 " },
  { name: "H9Trucode® LC2000 " },

];

const banks = ["Bank of America", "Chase Bank", "Wells Fargo", "Citibank", "HSBC"]; // Bank list

 const accountTypeLList  = [
  "Saving" ,
  "Current",
  "Recurring Deposit",
  "Fixed Deposit",
  "Salary Account",

];

const methods = [
  { id: "card", label: "Card", icon: <CiCreditCard2/> },
  { id: "cash", label: "Cash", icon: <BsCashCoin/> },
  { id: "upi", label: "UPI", icon: <CiMobile3/> },
  { id: "check", label: "Cheque", icon: cheque },
];
const Amcpayment = ({clientProductId}) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selected, setSelected] = useState(null);
  const navigate=useNavigate()

  const [isOpenproduct, setIsOpenproduct] = React.useState(false);
  const [searchQueryproduct, setSearchQueryproduct] = useState('');
  const countries = countryList().getData(); // Get country names
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [upiId, setUpiId] = useState(null);
  const [Cash, setCash] = useState("");
  const [Check, setCheck] = useState("");
  const [bank, setBank] = useState(null); // State for selected bank
  const [ifsc, setIfsc] = useState(null); // State for IFSC code
  const [date, setDate] = useState(""); // State for date picker
  const [cardNumber, setCardNumber] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);
  const [cvv, setCvv] = useState(null);

  const [search, setSearch] = useState(""); // State for search input
const [isAMCDropDownOpen, setIsAMCDropDownOpen] = useState(false);
  const [maintaincePlan,setMaintaincePlan]=useState("")//this is for the dropdonw
 const [selectedPlan, setSelectedPlan] = useState();
const [dropDownOpenbranch, setIsDropDownOpenbranch] = useState(false);
const [dropDownOpenACType, setIsDropDownOpenACType] = useState(false);
const [selectedStatus, setSelectedStatus] = useState(""); // Store selected status
const [amcDate,setAmcdate]=useState({amc_start_date:"",amc_end_date:""});
    const staticbanklist = ["SBI", "CANARA"]; // Example options 

  // State to manage the selected branch (renamed to selectedBranch)
  const [selectedBranch, setSelectedBranch] = useState(null);
  const[checkNumber,setCheckNumber]=useState(null);
  const [checkDate,setCheckDate]=useState(null)
  
  // Static list of branches
  const staticBranchList = ["Branch 1", "Branch 2", "Branch 3", "Branch 4"];

  // **********************Following is for Submit PAyment  Operaton ****************************
  const[accountType,setAccountType]=useState(null)
  const [initialAmount,setInitialAmount]=useState(0)
  const[discount,setDiscount]=useState(0);
  const[discountedAmount,setDiscountedAmount]=useState(0);
  const[calculateGst,setCalculateGst]=useState(0);
  const[payableAmount,setPayableAmount]=useState(0);
  const[yourPlan,setYourPlan]=useState(null)
  const[selectAccountType,setSelectAccountType]=useState(null)
  


  // Handle selecting a branch
  const handleSelectBranch = (branch) => {
    setSelectedBranch(branch);
    setIsDropDownOpenbranch(false); // Close dropdown after selecting
  };
  const handleSelectAccountType=(type)=>{
    setSelectAccountType(type)
    setIsDropDownOpenACType(false);
  }

      // Handle selecting an option
      const handleSelectbank = (status) => {
        setSelectedStatus(status);
        setIsDropDownOpen(false); // Close dropdown after selection
      };
  const filteredBanks = banks.filter((bankName) =>
    bankName.toLowerCase().includes(search.toLowerCase())
  );
  // Filter countries based on input
  const filteredCountries = countries.filter((country) =>
    country.label.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const toggleDropdownproduct = () => setIsOpenproduct(!isOpenproduct);

  const filteredproductmodel = productmodel.filter(client =>
    client.name.toLowerCase().includes(searchQueryproduct.toLowerCase())
  );

  const [isOpenpayment, setIsOpenpayment] = React.useState(false);
  const [dropDownOpen,setIsDropDownOpen]=useState("")
  const [searchQuerypayment, setSearchQuerypayment] = useState('');
  const toggleDropdownpayment = () => setIsOpenpayment(!isOpenpayment);

  // const filteredpayment = payment.filter(client =>
  //   client.name.toLowerCase().includes(searchQuerypayment.toLowerCase())
  // );
  const savePaymentData=async()=>{
    const today = new Date();
const formattedDate = today.toISOString().split('T')[0];
const paymentInfo={client_product_id:clientProductId,serial_number:"ABC123",maintenance_plan_id:selectedPlan,amc_start_date:amcDate.amc_start_date,amc_end_date:amcDate.amc_end_date,renewal_amount:payableAmount,payment_method:selected,upi_id:upiId,card_number:cardNumber,card_expiry:expiryDate,cvv:cvv,bank_name:selectedStatus,branch_name:selectedBranch,ifsc_code:ifsc,check_number:checkNumber,date:formattedDate, //account_type:selectAccountType,
  
}
try {
  const response=await renewAMC(paymentInfo)
  console.log("and server response is here-->",response)
  if (response.status === 201) {
    Swal.fire({
      title: 'Payment Successful!',
      text: 'Your payment has been processed successfully.',
      icon: 'success',
      confirmButtonText: 'OK',
      confirmButtonColor: '#3085d6'
    }).then(() => {
      // This runs after the user closes the alert
      navigate('/AMCstatus')

      
    });
  }
  
  
} catch (error) {
  Swal.fire({
    title: 'Payment Failed',
    text: 'There was an issue processing your payment. Please try again.',
    icon: 'error',
    confirmButtonText: 'Retry',
    confirmButtonColor: '#d33'
  });
  
  
  
}

  

  }

  const fetchAMCList=async()=>{
          try {
              const response=await fetchMaintenanceData();
              setMaintaincePlan(response.data)
          } catch (error) {
              
          }
      }
useEffect(()=>{
  fetchAMCList();

},[clientProductId])

useEffect(() => {
  const amount = parseFloat(yourPlan);
  const discountPercent = parseFloat(discount);
  // If amount is not a number, reset values
  if (isNaN(amount)) {
    setPayableAmount(0);
    setCalculateGst(0);
    // setDiscountedAmount(0);
    return;
  }


  if (!isNaN(amount) && !isNaN(discountPercent)) {
    const discountValue = (amount * discountPercent) / 100;
    const finalAmount = amount - discountValue;
    setDiscountedAmount(finalAmount.toFixed(2)); // Keep 2 decimal places
    const gstAmount = (finalAmount * 0.18).toFixed(2);
    setCalculateGst(gstAmount)
    const final=( parseFloat( gstAmount)+ parseFloat( finalAmount));
    setPayableAmount(parseFloat( final).toFixed(2))
  } else {
    // setDiscountedAmount("");
  }
}, [yourPlan, discount]);




// console.log("i got the plan bro",maintaincePlan)
const handlePlanTypeSelect = (type) => {
  // setSelectedPlan 
 const yourPlan= maintaincePlan && maintaincePlan.find((plan)=>plan.id===type);
 console.log("your plan is here",yourPlan)
 setYourPlan(yourPlan.amount )
  setIsAMCDropDownOpen(false)
  setSelectedPlan(type)
};
  return (
    <div className='w-full  '>
  
   <div className=" flex justify-center items-center  w-full ">
   <div className="bg-white p-0 m-0 rounded-lg shadow-lg w-full max-w-full ">
   <h2 className="text-xl font-medium text-center text-gray-800  m-3">
                        Amc Payment
                    </h2>

<div className='flex gap-4  p-0 m-0 '>


          <form className="w-[70%] pt-5 pb-6 px-2 rounded-lg bg-white   ">
            
 
 
            <div className='w-full flex flex-row justify-between  mt-3 mb-3  ml-0 mr-0  '>
                 <div className=" relative text-gray-600 w-[40%] ">
                                                <label className="block text-sm text-gray-600">Plan Type</label>
                                                <button
                                                    type="button"
                                                    className="flex w-full items-center justify-between rounded-md  bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                                                    onClick={() =>setIsAMCDropDownOpen (!isAMCDropDownOpen)}
                                                    value={selectedPlan}
                                                >
                                                    <span>
                                    {selectedPlan
                        ? maintaincePlan?.find(plan => plan.id === selectedPlan)?.plan_name
                        : "Select Plan Type"}
                </span>
                                                    {isAMCDropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                                </button>
                
                                                {isAMCDropDownOpen && (
                                                    <motion.div
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    transition={{ type: "spring", stiffness: 150 }}
                                                    className="absolute z-10 mt-1 min-h-40 w-full overflow-y-auto rounded-md  bg-white shadow-lg"
                                                  >
                                                    
                                                    <div className="absolute z-10 mt-1 min-h-40 w-full overflow-y-auto rounded-md  bg-white shadow-lg">
                                                         <div
                        onClick={() => handlePlanTypeSelect(null)}
                        className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100 text-gray-500 italic"
                    >
                              Select Plan Type
                    </div>
                                                        {maintaincePlan?.map((plan, index) => (
                                                          
                                                            <div
                                                                key={index}
                                                                onClick={() => handlePlanTypeSelect(plan.id)}
                                                                className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                                            >
                                                                {plan.plan_name}
                                                            </div>
                                                        ))}
                                                    </div>
                                                    </motion.div>

                                                )}
                                            </div>
            
                                            {/* this is date section */}
                                            <div className='w-[55%] flex flex-row justify-between '>
            
                                            <div className='w-[40%]' >
                                            <label className="block text-sm text-gray-600">AMC Start Date</label>
                <DatePicker
                    selected={amcDate.amc_start_date ? new Date(amcDate.amc_start_date) : null}
                    onChange={(date) =>
                        setAmcdate((prev) => ({
                            ...prev,
                            amc_start_date: date ? format(date, "yyyy-MM-dd") : "",
                        }))
                    }
                    maxDate={amcDate.amc_end_date ? new Date(amcDate.amc_end_date) : null}
                    className="w-full rounded-md  px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select a date"
                />
                                            </div>
                                            
                                            <div className='mr-2 w-[40%]'> 
                                                <label className="block text-sm text-gray-600 "> AMC End Date</label>
                                                <DatePicker
                    selected={amcDate.amc_end_date ? new Date(amcDate.amc_end_date) : null}
                    onChange={(date) =>
                        setAmcdate((prev) => ({
                            ...prev,
                            amc_end_date: date ? format(date, "yyyy-MM-dd") : "",
                        }))
                    }
                    minDate={amcDate.amc_start_date ? new Date(amcDate.amc_start_date) : null}
                    className="w-full rounded-md  px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select a date"
                />
                                            </div>
            
                                            </div>
            </div>

{/* *********** this is availabe payment method ************ */}
            <div className="p-6 bg-gray-50">
              <h2 className="mb-4 block font-semibold text-lg text-gray-800">Available Payment Methods</h2>
              <div className="grid grid-cols-3 gap-4">
                {methods.map((method) => (
                  <div
                    key={method.id}
                    onClick={() => setSelected(method.id)}
                    className={`flex items-center justify-center w-40 h-20 border rounded-lg cursor-pointer transition ${selected === method.id ? "border-primary shadow-md" : ""
                      }`}
                  >
                    <div className="flex flex-col items-center">
                      {method.icon==cheque ? (
                        <img src={cheque} alt="" className='w-12 h-13 mb-0 ' />
                      ):( 
                      <span className="text-2xl mb-1">{method.icon}</span>


                      ) }
                      <span className="block text-sm text-gray-600 mb-1">{method.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {selected === "upi" && (
                <div className="p-4 mt-6 bg-gray-50 border rounded-lg">
                  <label htmlFor="upiId" className="block mb-2  text-sm text-gray-600">
                    Enter UPI ID
                  </label>
                  <input
                    id="upiId"
                    type="text"
                    placeholder="example@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}

              {selected === "cash" 
                // <div className="p-4 mt-6 bg-gray-50 border rounded-lg">
                //   <label htmlFor="upiId" className="block mb-2  text-sm text-gray-600">
                //     Cash Received By:
                //   </label>
                //   <input
                //     id="upiId"
                //     type="text"
                //     placeholder="example"
                //     value={upiId}
                //     onChange={(e) => setUpiId(e.target.value)}
                //     className="w-full rounded-md border border-gray-300 px-3 py-2 
                //   text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                //   />
                // </div>
              }


              {selected === "card" && (
                <div className="p-4 mt-6 bg-gray-50 border rounded-lg">
                  {/* Card Number Input */}
                  <label htmlFor="cardNumber" className="block mb-2  text-sm text-gray-600">
                    Card Number
                  </label>
                  <input
                    id="cardNumber"
                    type="text"
                    placeholder="Enter Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    maxLength={16}
                    className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                  />

                  {/* Expiry Date Input */}
                  <label htmlFor="expiryDate" className="block mb-2  text-sm text-gray-600">
                    Expiry Date
                  </label>
                  <input
                    id="expiryDate"
                    type="month" // Use "month" for selecting expiry month/year
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                  />

                  {/* CVV Input */}
                  <label htmlFor="cvv" className="block mb-2  text-sm text-gray-600">
                    CVV
                  </label>
                  <input
                    id="cvv"
                    type="password"
                    placeholder="Enter CVV"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    maxLength={3}
                    className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              )}

              {selected === "check" && (
                <>

                <div className='p-4 mt-6 bg-gray-50  rounded-lg'>

                  <h2 className="  mb-4 text-lg font-medium mt-4 text-gray-700">Enter Bank Details</h2>
               <div className='flex gap-3'>

                     <div className="relative w-full text-gray-600">
      <label className="block text-sm text-gray-600">Select bank</label>

      <button
        type="button"
        className="flex w-full items-center justify-between rounded-md  bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
        onClick={() => setIsDropDownOpen(!dropDownOpen)}
      >
        {selectedStatus || " select Select bank"}
        {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </button>

      {dropDownOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md  bg-white shadow-lg"
        >
          {staticbanklist.map((status, index) => (
            <div
              key={index}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onClick={() => handleSelectbank(status)}
            >
              {status}
            </div>
          ))}
        </motion.div>
      )}
    </div> 


    <div className="relative text-gray-600 w-full">
      {/* Label */}
      <label className="block text-sm text-gray-600">Select Branch</label>

      {/* Dropdown Button */}
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-md  bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
        onClick={() => setIsDropDownOpenbranch(!dropDownOpenbranch)}
      >
        {selectedBranch || "Select Branch"}
        {dropDownOpenbranch ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </button>

      {/* Dropdown Options */}
      {dropDownOpenbranch && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md  bg-white shadow-lg"
        >
          {staticBranchList.map((branch, index) => (
            <div
              key={index}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onClick={() => handleSelectBranch(branch)}
            >
              {branch}
            </div>
          ))}
        </motion.div>
      )}
    </div>

    
               </div>

                  <div className='flex gap-3 mt-2'>


                  <div className="w-full">
                    <label htmlFor="ifsc" className=" mb-2 block text-sm text-gray-600">
                      IFSC Code
                    </label>
                    <input
                      id="ifsc"
                      type="text"
                      placeholder="Enter IFSC Code"
                      value={ifsc}
                      onChange={(e) => setIfsc(e.target.value)}
                      className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>



                 {/* select account type  */}
    <div className="relative text-gray-600 w-full">
      {/* Label */}
      <label className="block text-sm text-gray-600">Account Type</label>

      {/* Dropdown Button */}
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-md  bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
        onClick={() =>setIsDropDownOpenACType(!dropDownOpenACType)}
      >
        {selectAccountType || " Account Type"}
        {dropDownOpenACType ? <IoIosArrowUp /> : <IoIosArrowDown />}
      </button>

      {/* Dropdown Options */}
      {dropDownOpenACType && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 150 }}
          className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md  bg-white shadow-lg"
        >
          {accountTypeLList.map((type, index) => (
            <div
              key={index}
              className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
              onClick={() => handleSelectAccountType(type)}
            >
              {type}
            </div>
          ))}
        </motion.div>
      )}
    </div>

              

                  </div>
                  {/* IFSC Code Input */}
                  <div className='flex gap-3 mt-2'>

                  <div className="w-full">
                    <label htmlFor="ifsc" className=" mb-2 block text-sm text-gray-600">
                      Cheque No
                    </label>
                    <input
                      id="cheque"
                      type="text"
                      placeholder="Enter Cheque No"
                      value={checkNumber}
                      onChange={(e) => setCheckNumber(e.target.value)}
                      className="w-full rounded-md  px-3 py-2 
                  text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
              



<div className='w-full'>
    <label className="block text-sm mb-2 text-gray-600">Select Date</label>
    <input
        type="date"
        className="w-full rounded-md  px-3 py-2 text-sm
         focus:outline-none focus:ring-2 focus:ring-primary"
        placeholder="Select  Date" 
        onChange={(e)=> setCheckDate(e.target.value)}
    />


</div>

       </div>       

           
                </div>



                </>
              )}
            </div>
            
            {/* ****************this is the input box  for the amount and discount amount ************ */}
            <div className='flex flex-row justify-between  mb-2 ml-6 mr-6 '>

            <div className=' mt-2 w-[37%]'>
    <label className="block text-md mb-2 text-gray-900"> Amount</label>
    <input
       type="text"
       inputMode="decimal"  // or "numeric" if you don't need decimal points
       pattern="[0-9]*"
       className="w-full rounded-md  px-3 py-2 text-sm
        focus:outline-none focus:ring-2 focus:ring-primary"
       placeholder="Amount"
       value={yourPlan}
       onChange={(e) => {
         const onlyNumbers = e.target.value.replace(/[^0-9.]/g, '');
         setInitialAmount(onlyNumbers);
       }}
    />  
          </div>  

          {/* discount amout is here  */}
          <div className='w-[37%] mt-2'>
    <label className="block text-md mb-2 text-gray-900"> Discount</label>
    <input
  type="text"
  inputMode="decimal" // or use "numeric" if decimals aren't needed
  pattern="[0-9]*"
  className="w-full rounded-md  px-3 py-2 text-sm
   focus:outline-none focus:ring-2 focus:ring-primary"
  placeholder="Discount %"
  value={discount}
  onChange={(e) => {
    const onlyNumbers = e.target.value.replace(/[^0-9.]/g, '');
    setDiscount(onlyNumbers);
  }}
/>
 
          </div> 

            </div>
            {/* <div className='flex flex-col items-center justify-center' >
            <div className=' mt-2 w-[37%] text-center'>
    <label className="block text-md mb-2 text-gray-900">Total Amount</label>
    <input
        type="text"
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm
         focus:outline-none focus:ring-2 focus:ring-primary"
        placeholder="Amount"
        value={discountedAmount}
        readOnly
    />  
          </div>  
          <Link to="" >
              <button className='text-center btn-blue py-2 text-white px-3 flex  align-middle mt-4 '
              
              >
                Submit
              </button>
            </Link>
            </div> */}
            
            
           
          </form>

          <form className="w-[40%] pt-5 pb-6 px-6 rounded-lg bg-white ">
            <div className="w-96 p-6">
              <h2 className="mb-2 block text-lg text-gray-900">Order Summary</h2>

              <div className="mt-4 text-gray-600">
                <div className="flex justify-between">
                  <span>Balance amount:</span>
        <span className="font-medium text-gray-800">₹ {discountedAmount}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>GST (18%): <span className="text-primary cursor-pointer">&#9432;</span></span>
                  <span className="font-medium text-gray-800">₹ {calculateGst}  </span>
                </div>
                <div className="border-t mt-4 pt-4 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total: <span className="text-sm font-normal text-gray-600">(Incl. GST)</span></span>
                  <span>₹ {payableAmount}</span>
                </div>
              </div>

            
<Link to="">
  {
    // !payableAmount ||!discountedAmount
  }
              <button  
               className={`w-full mt-6 py-3 text-white font-semibold rounded-lg transition ${
                !payableAmount || !discountedAmount
                  ? 'bg-[#0808085e] cursor-not-allowed'
                  : 'bg-primary'
              }`}
               onClick={()=>savePaymentData()}>
                Confirm Payment
              </button>
</Link>
            </div>
          </form>

        </div>
</div>
</div>
</div>

 
  )
}

export default Amcpayment
