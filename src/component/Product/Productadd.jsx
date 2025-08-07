import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BasicInfo from './Forms/BasicInfo';
import Feature from './Forms/Feature';
import Specification from './Forms/Specification';
import OutputSection from './Forms/OutputSection';
import AdditionalInfo from './Forms/AdditionalInfo';
import ProductImage from './Forms/ProductImage';
import { GrNext, GrPrevious } from 'react-icons/gr';
import { addProductAPI } from '../../api_services/productService';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const ProductAddStepForm = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(0);

  // Multi-step form data
  const [formData, setFormData] = useState({
    basicInfo: {
      product_name: '',
      product_type_id: '',
      warranty: '',
      weight: '',
      minimum_line: '',
      body_design: '',
      size: '',
    },
    feature: {
      fonts: '',
      supported_file: '',
      supported_language: '',
      built_in_feature: '',
      special_feature: '',
      humidity_tolerance: '',
      operating_temperature: '',
      sequential_numbering: '',
      life_time_free_software: '',
      field_rotation: '',
      production: '',
      setup_time: '',
    },
    additionalInfo: {
      maintainance: '',
      mode: '',
      consumable: '',
      source_life: '',
      accessories: '',
      umbilical_tube_length: '',
      message: '',
      message_creation: '',
      automatic_date_time: '',
    },
    specification: {
      ram: '',
      storage: '',
      screen: '',
      processor: '',
      connectivity: '',
      power_supply: '',
      cooling_system: '',
    },
    outputSection: {
      maximum_printing_speed: '',
      throw_distance: '',
      dot_size: '',
      marking_length: '',
      minimum_line: '',
      print_delay: '',
      ink_marking_type: '',
      printed_dimension: '',
      marking_area: '',
    },
    productImage: {
      product_image: '',
    },
  });

  // More granular error management (per field, per section)
  const [errors, setErrors] = useState({
    basicInfo: {},
    productImage: {},
  });

  // -- Validation functions --
  const validateBasicInfo = () => {
    const { product_name, product_type_id } = formData.basicInfo;
    let errs = {};
    if (!product_name.trim()) errs.product_name = 'Product name is required';
    if (!product_type_id.trim()) errs.product_type_id = 'Product type is required';
    return errs;
  };

  const validateProductImage = () => {
    const { product_image } = formData.productImage;
    let errs = {};
    if (!product_image) errs.product_image = 'Product image is required';
    return errs;
  };

  // -- Update form data handler --
  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  };

  // Step mapping
  const steps = [
    { component: <BasicInfo data={formData.basicInfo} updateData={data => updateFormData('basicInfo', data)} errors={errors.basicInfo} />, label: 'Basic Information' },
    { component: <Feature data={formData.feature} updateData={data => updateFormData('feature', data)} />, label: 'Feature' },
    { component: <AdditionalInfo data={formData.additionalInfo} updateData={data => updateFormData('additionalInfo', data)} />, label: 'Additional Information' },
    { component: <Specification data={formData.specification} updateData={data => updateFormData('specification', data)} />, label: 'Specification' },
    { component: <OutputSection data={formData.outputSection} updateData={data => updateFormData('outputSection', data)} />, label: 'Output Section' },
    { component: <ProductImage data={formData.productImage} updateData={data => updateFormData('productImage', data)} errors={errors.productImage} />, label: 'Product Image' },
  ];

  // Stepper navigation
  const nextStep = () => setCurrentStep(s => (s < steps.length - 1 ? s + 1 : s));
  const prevStep = () => setCurrentStep(s => (s > 0 ? s - 1 : s));

  // Main submit handler
  const handleSubmit = async () => {
    const basicInfoErrors = validateBasicInfo();
    const productImageErrors = validateProductImage();

    setErrors({
      basicInfo: basicInfoErrors,
      productImage: productImageErrors,
    });

    const hasBasicInfoError = Object.keys(basicInfoErrors).length > 0;
    const hasProductImageError = Object.keys(productImageErrors).length > 0;

    if (hasBasicInfoError || hasProductImageError) {
      // Gather error messages for Swal summary
      const frontErrs = [...Object.values(basicInfoErrors), ...Object.values(productImageErrors)];
      if (frontErrs.length > 0) {
        Swal.fire({
          text: frontErrs.join('\n'),
          icon: 'error',
          draggable: true,
        });
      }
      // Optionally, take the user to the step with an error
      if (hasBasicInfoError) setCurrentStep(0);
      else if (hasProductImageError) setCurrentStep(steps.length - 1);
      return;
    }

    // Gather all fields for the API request
    const data = {
      ...formData.basicInfo,
      ...formData.feature,
      ...formData.additionalInfo,
      ...formData.outputSection,
      ...formData.productImage,
      ...formData.specification,
    };

    const response = await addProductAPI(data);
    if (response.status === 201) {
      Swal.fire({
        title: 'Success',
        text: 'Product Created Successfully',
        icon: 'success',
      });
      navigate('/Productlist');
    } else {
      // Parse backend error format for user-friendly display
      let errorMsg = 'An error occurred';
      if (
        response.response &&
        response.response.data &&
        response.response.data.errors
      ) {
        const errors = response.response.data.errors;
        if (typeof errors === 'object') {
          errorMsg = Object.values(errors)
            .flat()
            .join('\n');
        } else if (typeof errors === 'string') {
          errorMsg = errors;
        }
      }
      Swal.fire({
        text: errorMsg,
        icon: 'error',
      });
    }
  };

  return (
    <div className="flex flex-col items-center py-8 min-h-screen bg-gray-100">
      {/* Step Indicator */}
      <div className="w-full sm:w-[70%] mx-auto mt-4 mb-6 relative">
        <div className="flex relative items-center w-full">
          <div className="absolute w-full h-[1.5px] bg-gray-300 rounded-full"></div>
          <motion.div
            className="absolute h-[1.5px] bg-gradient-to-r from-primary_light to-primary rounded-full"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          <div className="flex relative justify-between w-full">
            {steps.map((_, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className="flex relative flex-col items-center cursor-pointer"
              >
                <div
                  className={
                    'w-8 h-8 flex items-center justify-center rounded-full text-white font-semibold transition-all ' +
                    (currentStep >= idx ? 'bg-primary' : 'bg-gray-300') +
                    ((errors.basicInfo && idx === 0 && Object.keys(errors.basicInfo).length) ? ' bg-red-500' : '') +
                    ((errors.productImage && idx === steps.length - 1 && Object.keys(errors.productImage).length) ? ' bg-red-500' : '')
                  }
                >
                  {idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Step Labels */}
        <div className="flex justify-between mt-2 font-semibold">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`text-xs text-center w-14 ${currentStep === idx ? 'text-primary font-bold' : 'text-gray-400'}`}
            >
              {step.label}
            </div>
          ))}
        </div>
      </div>
      {/* Form Content */}
      <div className="flex-1 px-4 py-6 w-full">
        <div className="flex overflow-y-hidden flex-col items-start px-6 pb-6 w-full bg-white rounded-lg shadow-lg">
          <div className="flex sticky top-0 z-10 justify-between items-center pt-6 w-full bg-white">
            <h2 className="mb-5 text-xl font-medium text-gray-800">
              {steps[currentStep].label}
            </h2>
            <div className="flex gap-2 justify-between items-center">
              {currentStep !== 0 && (
                <button
                  className="flex gap-1 items-center px-2 py-1 w-full text-sm text-gray-500 bg-gray-200 rounded-md transition-all hover:shadow-xl sm:w-auto"
                  onClick={prevStep}
                >
                  <GrPrevious /> Prev
                </button>
              )}
              <button
                className="flex gap-1 items-center px-2 py-1 text-sm text-white rounded-md transition-all bg-primary hover:shadow-xl sm:w-auto"
                onClick={currentStep === steps.length - 1 ? handleSubmit : nextStep}
              >
                {currentStep === steps.length - 1 ? (
                  'Submit'
                ) : (
                  <>
                    Next <GrNext />
                  </>
                )}
              </button>
            </div>
          </div>
          {/* Render the current form step component */}
          <div className="w-full">{steps[currentStep].component}</div>
        </div>
      </div>
    </div>
  );
};

export default ProductAddStepForm;
