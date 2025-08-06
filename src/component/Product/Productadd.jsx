import React, { useState } from "react";
import { motion } from "framer-motion";
import BasicInfo from "./Forms/BasicInfo";
import Feature from "./Forms/Feature";
import Specification from "./Forms/Specification";
import OutputSection from "./Forms/OutputSection";
import AdditionalInfo from "./Forms/AdditionalInfo";
import ProductImage from "./Forms/ProductImage";
import { GrNext, GrPrevious } from "react-icons/gr";
import { addProductAPI } from "../../api_services/productService";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const ProductAddStepForm = () => {
    const navigate = useNavigate();

    const [currentStep, setCurrentStep] = useState(0);//used to store the steps when user changes the form step from step 1 to step 6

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
        if (!product_type_id.trim()) errors.product_type = "Product type is required";
    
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

        console.log("Spread operator", data);
        const response  = await addProductAPI(data);
        console.log("Response", response);
        if (response.status == 201) {
            Swal.fire({
                title: `Success`,
                text: "Product Created Successfully",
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
                            <div key={index} onClick={()=>{setCurrentStep(index)}} className="cursor-pointer relative flex flex-col items-center">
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
    );
};

export default ProductAddStepForm;
