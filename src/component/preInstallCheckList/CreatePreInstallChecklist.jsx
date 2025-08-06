import React, { useEffect, useState } from "react";
import { getAllProductsAPI } from "../../api_services/productService";
import Swal from "sweetalert2";
import { createChecklistAPI } from "../../api_services/checklistServices";
import { motion } from "framer-motion";
import { IoMdAdd, IoMdClose } from "react-icons/io";



const CreatePreInstallChecklist = ({ isOpen, setIsOpen }) => {
  const [inputValue, setInputValue] = useState("");
  const [items, setItems] = useState([]);
  const [formName,setFormName]=useState(null);
  const [fetchAgain,setFetchAgain]=useState(false);
    const [triggerSubmit, setTriggerSubmit] = useState(false);
    if (!isOpen) return null;

  

  const handleAdd = () => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue]);
      setInputValue("");
    }
  };

  const handleRemove = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };
  // const [selectedProduct, setSelectedProduct] = useState("");
  // const [products,setProducts]=useState([]);

  // const handleSubmit= async()=>{
  //   handleAdd();
  //   setTriggerSubmit(true);
  // }

  // useEffect(() => {
  //   if (triggerSubmit) {
  //     const submitChecklist = async () => {
  //       const payload = {
  //         checklist_name: formName,
  //         checklist_type_id: 1,
  //         status: 1,
  //         checklist_points: items, // Now items is updated
  //       };
  
  //       console.log("your payload for preInstall--->", payload);
  
  //       try {
  //         // Uncomment this when you are ready to hit the API
  //         // const response = await createChecklistAPI(payload);
  //         // console.log("after hard work", response);
  
  //         // if (response.status === 201) {
  //           setFetchAgain((prev) => !prev);
  //           Swal.fire({
  //             icon: "success",
  //             title: "Pre Service Checklist Created!",
  //             text: "Your checklist has been successfully added.",
  //             showConfirmButton: false,
  //             timer: 2000, // Auto-close after 2 seconds
  //           });
  //         }
  //       // } 
  //       catch (error) {
  //         Swal.fire({
  //           icon: "error",
  //           title: "Oops!",
  //           text: `${error.message}`,
  //           confirmButtonColor: "#d33",
  //         });
  //       } finally {
  //         setTriggerSubmit(false); // Reset flag after API call
  //       }
  //     };
  
  //     submitChecklist();
  //   }
  // }, [items]); // Runs only when `items` updates
  
    
  // const fetchAllProducts=async()=>{
  //   try {
  //   const response=await getAllProductsAPI();
  //   setProducts(response.data.data)


      
  //   } catch (error) {
  //     console.log(error)

  //   }

  // }

  // useEffect(()=>{
  //   fetchAllProducts();
  // },[fetchAgain])

  const handleSubmit = async () => {
  
    const updatedItems = inputValue.trim() !== "" ? [...items, inputValue] : items; // Ensure input is added
  
    if (updatedItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Empty Checklist",
        text: "Please add at least one item before submitting.",
      });
      return;
    }
  
    const payload = {
      checklist_name: formName,
      checklist_type_id: 1,
      status: 1,
      checklist_points: updatedItems,
    };
  
    console.log("your payload before submit--> ", payload);
    setFormName("")
  
  
    try {
      // Uncomment the following line when ready to send API request
      const response = await createChecklistAPI(payload);
  
      console.log("after hard work", response);
  
      if (response.status === 201) {
        setFetchAgain((prev) => !prev);
        setItems([]); // Clear items after successful submit
        setInputValue(""); // Clear input
        Swal.fire({
          icon: "success",
          title: "Pre Service Checklist Created!",
          text: "Your checklist has been successfully added.",
          showConfirmButton: false,
          timer: 2000,
        });
        setIsOpen(false);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: `${error.message}`,
        confirmButtonColor: "#d33",
      });
    }
  };
  
  




  return (
    <div className="fixed inset-0 flex h-full w-screen items-center justify-center z-50 bg-black bg-opacity-50 p-4 backdrop-blur-sm bg-opacity-50 ">
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.7 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
      >
        {/* Close Button */}
        <button onClick={() => setIsOpen(false)}
          className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
        >
          <IoMdClose />
        </button>

        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">
        Pre Install  Form </h2>
  
  
  
  
 
  
  {/* First Div */}
  <div className="relative mb-2 w-full ">
    <label htmlFor="" className="block text-sm text-gray-600"> Checklist Name</label>
    <input 
      type="text" 
      value={formName} 
      onChange={(e)=>setFormName(e.target.value)}
      placeholder="Enter CheckList Name" 
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    />
  </div>
  {/* this is the dropdown list  */}
  {/* <div className="relative w-full ">
    <label htmlFor=""> Select Product</label>
    <select
    className="w-full px-2 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
    value={selectedProduct}
    onChange={(e) => setSelectedProduct(e.target.value)}
    >
      <option value="" disabled>Select a product</option>
        {products?.map((product, index) => (
          <option key={index} value={ product.id}>
            { product.product_name}
          </option>
        ))}

    </select>
     
  </div> */}
  {/* First Div */}
 

  {/* Second Div */}
  <div className="relative w-full ">
    <label className="block text-md text-gray-900">Enter Item:</label>
    <div className="flex gap-2">
      <input
        type="text"
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        className="flex w-full items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm text-white transition-all hover:shadow-xl sm:w-auto "
        onClick={handleAdd}
      >
         <span className="font-bold"><IoMdAdd size={15} /></span>Add</button></div>

    <div className=" mt-5 w-full max-h-[30vh] overflow-y-auto border border-gray-300  rounded-lg shadow-lg">  
    <ul className="mt-0 w-full">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-center p-2 border-b border-gray-300">
          <span className="w-[65%] break-words">{item}</span>
          <button
            className="px-2 py-1 bg-red-200  text-red-500 rounded-lg hover:bg-red-600"
            onClick={() => handleRemove(index)}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
    </div>
    <div className="flex justify-center">
    <button type="button" onClick={()=>handleSubmit()} className="px-4 py-2 mt-3 bg-primary text-white rounded-lg shadow hover:bg-primary w-20">
    Save
  </button>

    </div>
  </div>
</motion.div>
</div>

    

 
      
        
    
      
     
 


 

       
    
  );
};

export default CreatePreInstallChecklist;
