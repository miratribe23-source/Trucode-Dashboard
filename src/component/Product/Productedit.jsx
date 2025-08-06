import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import BasicInfo from "./EditForms/BasicInfo";
import Feature from "./EditForms/Feature";
import Specification from "./EditForms/Specification";
import OutputSection from "./EditForms/OutputSection";
import AdditionalInfo from "./EditForms/AdditionalInfo";
import ProductImage from "./EditForms/ProductImage";
import { GrNext, GrPrevious } from "react-icons/gr";
import { addProductAPI, editProductAPI, getCurrentProductAPI } from "../../api_services/productService";
import Swal from "sweetalert2";
import { useLocation, useNavigate } from "react-router-dom";

const Productedit = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [currentStep, setCurrentStep] = useState(0);

    // State to store form data
    const [formData, setFormData] = useState({
        basicInfo: {
            product_name: "",
            product_type_id: "",
            warranty: "",
            weight: "",
            minimum_line: "",
            body_design: "",
            size: "",
        },
        feature: {
            fonts: "",
            supported_file: "",
            supported_language: "",
            built_in_feature: "",
            special_feature: "",
            humidity_tolerance: "",
            operating_temperature: "",
            sequential_numbering: "",
            life_time_free_software: "",
            field_rotation: "",
            production: "",
            setup_time: "",
        },
        additionalInfo: {
            maintainance: "",
            mode: "",
            consumable: "",
            source_life: "",
            accessories: "",
            umbilical_tube_length: "",
            message: "",
            message_creation: "",
            automatic_date_time: "",
        },
        specification: {
            ram: "",
            storage: "",
            screen: "",
            processor: "",
            connectivity: "",
            power_supply: "",
            cooling_system: "",
        },
        outputSection: {
            maximum_printing_speed: "",
            throw_distance: "",
            dot_size: "",
            marking_length: "",
            minimum_line: "",
            print_delay: "",
            ink_marking_type: "",
            printed_dimension: "",
            marking_area: "",
        },
        productImage: {
            product_image: "",
        },
    });


    const validateBasicInfo = () => {
        const { product_name, product_type_id, warranty } = formData.basicInfo;
        let errors = {};
    
        if (!product_name.trim()) errors.product_name = "Product name is required";
        if (!product_type_id) errors.product_type = "Product type is required";
    
        return errors;
    };
    
    const validateProductImage = () => {
        const { product_image } = formData.productImage;
        let errors = {};
        console.log("Validation", product_image);
        if (!product_image) errors.product_image = "Product image is required";
    
        return errors;
    };

    
    const [errors, setErrors] = useState({
        basicInfo: false,
        productImage: false,
    });

    
    
    // Function to update state for any step
    const updateFormData = (section, data) => {
        console.log("sd", section,data)
        setFormData((prevData) => ({
            ...prevData,
            [section]: { ...prevData[section], ...data },
        }));
    };

    const steps = [
        { component: <BasicInfo data={formData.basicInfo} updateData={(data) => updateFormData("basicInfo", data)} />, label: "Basic Information" },
        { component: <Feature data={formData.feature} updateData={(data) => updateFormData("feature", data)} />, label: "Feature" },
        { component: <AdditionalInfo data={formData.additionalInfo} updateData={(data) => updateFormData("additionalInfo", data)} />, label: "Additional Information" },
        { component: <Specification data={formData.specification} updateData={(data) => updateFormData("specification", data)} />, label: "Specification" },
        { component: <OutputSection data={formData.outputSection} updateData={(data) => updateFormData("outputSection", data)} />, label: "Output Section" },
        { component: <ProductImage data={formData.productImage} updateData={(data) => updateFormData("productImage", data)} />, label: "Product Image" },
    ];

    const nextStep = () => {
      console.log("ergerg", formData);
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async() => {
        console.log("Final Form Data:", formData);

        const basicInfoErrors = validateBasicInfo();
        const productImageErrors = validateProductImage();
    
        const hasBasicInfoError = Object.keys(basicInfoErrors).length > 0;
        const hasProductImageError = Object.keys(productImageErrors).length > 0;
    
        // Update error state
        setErrors({
            basicInfo: hasBasicInfoError,
            productImage: hasProductImageError,
        });
    
        // Prevent submission if errors exist
        if (hasBasicInfoError || hasProductImageError) {
            console.log("Validation failed:", { basicInfoErrors, productImageErrors });
            return;
        }
        
        const data = {...formData.basicInfo, ...formData.feature, ...formData.additionalInfo, ...formData.outputSection, ...formData.productImage, ...formData.specification};
        let id = location.pathname.split("/")[2];

        console.log("Spread operator", data, id);
        const response  = await editProductAPI(data, id);
        console.log("Response", response);
        if (response.status == 200) {
            Swal.fire({
                title: `Success`,
                text: "Product Updated Successfully",
                icon: "success",
                draggable: true,
            });
             navigate("/Productlist")
        } else {
            Swal.fire({
                text: `${response.response.data.errors}`,
                icon: "error",
                draggable: true,
            });
        }
        // Send data to backend
    };
    

    const fetchAndSetExistingProduct = async (id) => {
      try {
          console.log("Current Product --->", id);
          const response = await getCurrentProductAPI(id);
          console.log("Response", response.data.data.product_name);
  
          if (response.status == 200) {
              setFormData({
                  basicInfo: {
                      product_name: response.data.data.product_name || "",
                      product_type_id: response.data.data.product_type_id || "",
                      warranty: response.data.data.warranty || "",
                      weight: response.data.data.weight || "",
                      minimum_line: response.data.data.minimum_line || "",
                      body_design: response.data.data.body_design || "",
                      size: response.data.data.size || "",
                  },
                  feature: {
                      fonts: response.data.data.fonts || "",
                      supported_file: response.data.data.supported_file || "",
                      supported_language: response.data.data.supported_language || "",
                      built_in_feature: response.data.data.built_in_feature || "",
                      special_feature: response.data.data.special_feature || "",
                      humidity_tolerance: response.data.data.humidity_tolerance || "",
                      operating_temperature: response.data.data.operating_temperature || "",
                      sequential_numbering: response.data.data.sequential_numbering || "",
                      life_time_free_software: response.data.data.life_time_free_software || "",
                      field_rotation: response.data.data.field_rotation || "",
                      production: response.data.data.production || "",
                      setup_time: response.data.data.setup_time || "",
                  },
                  additionalInfo: {
                      maintainance: response.data.data.maintainance || "",
                      mode: response.data.data.mode || "",
                      consumable: response.data.data.consumable || "",
                      source_life: response.data.data.source_life || "",
                      accessories: response.data.data.accessories || "",
                      umbilical_tube_length: response.data.data.umbilical_tube_length || "",
                      message: response.data.data.message || "",
                      message_creation: response.data.data.message_creation || "",
                      automatic_date_time: response.data.data.automatic_date_time || "",
                  },
                  specification: {
                      ram: response.data.data.ram || "",
                      storage: response.data.data.storage || "",
                      screen: response.data.data.screen || "",
                      processor: response.data.data.processor || "",
                      connectivity: response.data.data.connectivity || "",
                      power_supply: response.data.data.power_supply || "",
                      cooling_system: response.data.data.cooling_system || "",
                  },
                  outputSection: {
                      maximum_printing_speed: response.data.data.maximum_printing_speed || "",
                      throw_distance: response.data.data.throw_distance || "",
                      dot_size: response.data.data.dot_size || "",
                      marking_length: response.data.data.marking_length || "",
                      minimum_line: response.data.data.minimum_line || "",
                      print_delay: response.data.data.print_delay || "",
                      ink_marking_type: response.data.data.ink_marking_type || "",
                      printed_dimension: response.data.data.printed_dimension || "",
                      marking_area: response.data.data.marking_area || "",
                  },
                  productImage: {
                      product_image: response.data.data.product_image || "",
                  },
              });
          }
      } catch (err) {
          console.log("Error fetching product data:", err);
      }
  };
  

    useEffect(()=>{
      let id = location.pathname.split("/")[2];
      fetchAndSetExistingProduct(id);
    },[])

    return (
        <div className="flex flex-col items-center w-full">
            {/* Step Indicator and Progress Bar */}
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
                            <div key={index} className="relative flex flex-col items-center">
                            <div className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-semibold transition-all
                                ${currentStep >= index ? "bg-primary" : "bg-gray-300"}
                                ${errors.basicInfo && index === 0 ? "bg-red-500 " : ""}
                                ${errors.productImage && index === steps.length - 1 ? "bg-red-500 " : ""}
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
            <div className="w-full">
                <div style={{ maxHeight: "60vh", minHeight: "60vh" }} className='w-full bg-white pb-6 px-6 shadow-lg overflow-y-auto rounded-lg flex flex-col items-start'>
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
    );
};

export default Productedit;
