import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MdOutlineInventory2 } from "react-icons/md"; // Importing an icon for product
import { GiWeight } from "react-icons/gi"; // Icon for weight
import { getCurrentProductAPI } from "../../api_services/productService";
import { useLocation } from "react-router-dom";
import countryList from "react-select-country-list";
import { Typography } from "@material-tailwind/react";
import { fielUrl } from "../../config/url";
import { IoMdAdd } from "react-icons/io";

const ViewProduct = () => {
    const location = useLocation();
    const product_id = location?.pathname?.split("/")[2];
    const [product, setProductsData] = useState();
    const handleChange = () => {};
    const data = {
        product_name: "abc",
        product_type: "CIJ",
        warranty: "1 Year",
        size: "Unknown",
        line: "abc",
        weight: "560 KG",
        body_design: "design",
    };
    const fetchProductData = async () => {
        try {
            const productResp = await getCurrentProductAPI(product_id);
            console.log("product Resp", productResp.data.data);
            setProductsData(productResp.data.data);
        } catch (error) {
            console.error("Error fetching product:", error);
        }
    };

    useEffect(() => {
        fetchProductData();
    }, [product_id]);
    console.log("Hello Final", product);
    return (

<div className="mt-4 flex flex-col items-start gap-4">

<div className="w-full  flex flex-row flex-wrap">
  <div className="w-[100%] md:w-[60%]  pr-0 md:pr-2 flex flex-col items-start gap-4">
  <div className='w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start'>
      <h2 className="mb-5 text-xl font-medium text-gray-800">Product Information</h2>
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">

      {/* Name Field */}
      <div className="w-full sm:w-1/2">
        <label className="block text-sm text-gray-600">Product Name</label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter product name"
          value={product?.product_name||"Not Specified"}
          readOnly
        />
      </div>
      <div className="w-full sm:w-1/2">
        <label className="block text-sm text-gray-600">Product Type</label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter product type"
          value={product?.product_type?.product_type_name||"Not Specified"}
          readOnly
        />
      </div>
      </div>

      {/* Size & Warranty (Responsive: Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
      <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Size</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter warranty details"
            value={product?.size || "Not Specified"}
          readOnly
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Warranty</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter warranty details"
            value={product?.warranty||"Not Specified"}
          readOnly
          />
        </div>
      </div>

      {/* Line & Weight (Responsive: Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Line</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter line details"
            value={product?.line||"Not Specified"}
          readOnly
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Weight</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter weight"
            value={product?.weight||"Not Specified"}
          readOnly
          />
        </div>
      </div>

      {/* Body Design (Textarea) */}
      <div className="w-full">
        <label className="block text-sm text-gray-600">Body Design</label>
        <textarea
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          rows="3"
          placeholder="Describe the body design"
          value={product?.body_design||"Not Specified"}
          readOnly
        ></textarea>
      </div>
      
    </div> 
    <div className='w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start'>
      <h2 className="mb-5 text-xl font-medium text-gray-800">Features</h2>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Fonts */}
        <div>
          <label className="block text-sm text-gray-600">Fonts</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter fonts"
            value={product?.fonts || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Supported Languages (Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Supported Languages</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter supported languages"
            value={product?.supported_language || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Supported Files (Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Supported Files</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter supported files"
            value={product?.supported_file || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Built-in Other Features (Text Area) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Built-in Other Features</label>
          <textarea
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter built-in features"
            rows="3"
            value={product?.built_in_feature || 'Not Specified'}
            readOnly
          ></textarea>
        </div>

        {/* Special Feature (Text Area) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Special Feature</label>
          <textarea
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter special feature"
            rows="3"
            value={product?.special_feature || 'Not Specified'}
            readOnly
          ></textarea>
        </div>

        {/* Humidity Temperature */}
        <div>
          <label className="block text-sm text-gray-600">Humidity Temperature</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter humidity temperature"
            value={product?.humidity_tolerance || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Operating Temperature */}
        <div>
          <label className="block text-sm text-gray-600">Operating Temperature</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter operating temperature"
            value={product?.operating_temperature || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Sequential Numbering */}
        <div>
          <label className="block text-sm text-gray-600">Sequential Numbering</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter sequential numbering"
            value={product?.sequential_numbering || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Lifetime Free Software */}
        <div>
          <label className="block text-sm text-gray-600">Lifetime Free Software</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter software details"
            value={product?.life_time_free_software || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Field Rotation */}
        <div>
          <label className="block text-sm text-gray-600">Field Rotation</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter field rotation"
            value={product?.field_rotation || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Production */}
        <div>
          <label className="block text-sm text-gray-600">Production</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter production details"
            value={product?.production || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Setup Time */}
        <div>
          <label className="block text-sm text-gray-600">Setup Time</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter setup time"
            value={product?.setup_time || 'Not Specified'}
            readOnly
          />
        </div>
      </div>
    </div>    
    <div className='w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start'>
      <h2 className="mb-5 text-xl font-medium text-gray-800">Additional Information</h2>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Maintenance */}
        <div>
          <label className="block text-sm text-gray-600">Maintenance</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter maintenance details"
            value={product?.maintainance || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Mode */}
        <div>
          <label className="block text-sm text-gray-600">Mode</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter mode"
            value={product?.mode || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Consumable */}
        <div>
          <label className="block text-sm text-gray-600">Consumable</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter consumable details"
            value={product?.consumable || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Source Life */}
        <div>
          <label className="block text-sm text-gray-600">Source Life</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter source life"
            value={product?.source_life || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Accessories */}
        <div>
          <label className="block text-sm text-gray-600">Accessories</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter accessories"
            value={product?.accessories || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Umbilical Tube Length */}
        <div>
          <label className="block text-sm text-gray-600">Umbilical Tube Length</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter umbilical tube length"
            value={product?.umbilical_tube_length || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Self */}
        {/* <div>
          <label className="block text-sm text-gray-600">Self</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter self details"
            value={product?.umbilical_tube_length}
            readOnly
          />
        </div> */}

        {/* Message */}
        <div>
          <label className="block text-sm text-gray-600">Message</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter message"
            value={product?.message || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Message Details (Single Line, Full Width) */}
        <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Message Creation</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter message details"
            value={product?.message_creation || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Automatic Date and Time */}
        <div>
          <label className="block text-sm text-gray-600">Automatic Date and Time</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter automatic date and time"
            value={product?.automatic_date_time || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Other Details (Text Area, Full Width) */}
        {/* <div className="sm:col-span-2">
          <label className="block text-sm text-gray-600">Other Details</label>
          <textarea
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter other details"
            rows="3"
          ></textarea>
        </div> */}
      </div>
    </div>
  </div>
  <div className="w-[100%] md:w-[40%] pl-0 md:pl-2 flex flex-col items-start gap-4">
  {/* Specification */}
  <div className="w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start">
      <h2 className="mb-4 text-xl font-medium text-gray-800">Product Image</h2>

      {/* Drop Zone */}
      <div
        className="w-full max-w-md border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer transition hover:border-primary"
       
      >
        {product?.product_image ? (
          <img src={`${fielUrl}${product?.product_image}`} alt="Uploaded Preview" className="w-full h-fit object-fit rounded-md" />
        ) : (
          <p className="text-gray-500 text-center">No image found</p>
        )}
      </div>

    </div> 
  <div className='w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start'>
      <h2 className="mb-5 text-xl font-medium text-gray-800">Specifications</h2>

      {/* RAM & Storage (Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">RAM</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter RAM details"
            value={product?.ram || 'Not Specified'}
            readOnly
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Storage</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter storage details"
            value={product?.storage || 'Not Specified'}
            readOnly
          />
        </div>
      </div>

      {/* Processor & Screen (Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Processor</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter processor details"
            value={product?.processor || 'Not Specified'}
            readOnly
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Screen</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter screen details"
            value={product?.screen || 'Not Specified'}
            readOnly
          />
        </div>
      </div>

      {/* Connectivity & Power Supply (Side by Side on Large Screens) */}
      <div className="w-full flex flex-col sm:flex-row gap-4 mb-4">
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Connectivity</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter connectivity details"
            value={product?.connectivity || 'Not Specified'}
            readOnly
          />
        </div>
        <div className="w-full sm:w-1/2">
          <label className="block text-sm text-gray-600">Power Supply</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter power supply details"
            value={product?.power_supply || 'Not Specified'}
            readOnly
          />
        </div>
      </div>

      {/* Cooling System (Full Width) */}
      <div className="w-full">
        <label className="block text-sm text-gray-600">Cooling System</label>
        <input
          type="text"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter cooling system details"
          value={product?.cooling_system || 'Not Specified'}
          readOnly
        />
      </div>

    </div>

    <div className='w-full bg-white p-6 shadow-xl rounded-lg flex flex-col items-start'>
      <h2 className="mb-5 text-xl font-medium text-gray-800">Output Details</h2>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Maximum Printing Speed */}
        <div>
          <label className="block text-sm text-gray-600">Maximum Printing Speed</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter speed"
            value={product?.maximum_printing_speed || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Throw Distance */}
        <div>
          <label className="block text-sm text-gray-600">Throw Distance</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter throw distance"
            value={product?.throw_distance || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Printing Lines */}
        {/* <div>
          <label className="block text-sm text-gray-600">Printing Lines</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter printing lines"
            
          />
        </div> */}

        {/* Dot Lines */}
        <div>
          <label className="block text-sm text-gray-600">Dot Lines</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter dot lines"
            value={product?.dot_size || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Marking Length */}
        <div>
          <label className="block text-sm text-gray-600">Marking Length</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter marking length"
            value={product?.marking_length || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Minimum Line */}
        <div>
          <label className="block text-sm text-gray-600">Minimum Line</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter minimum line"
            value={product?.minimum_line || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Print Delays */}
        <div>
          <label className="block text-sm text-gray-600">Print Delays</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter print delays"
            value={product?.print_delay || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Ink/Mark Type */}
        <div>
          <label className="block text-sm text-gray-600">Ink/Mark Type</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter ink/mark type"
            value={product?.ink_marking_type || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Marking Area */}
        <div>
          <label className="block text-sm text-gray-600">Marking Area</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter marking area"
            value={product?.marking_area || 'Not Specified'}
            readOnly
          />
        </div>

        {/* Printer Dimensions */}
        <div>
          <label className="block text-sm text-gray-600">Printer Dimensions</label>
          <input
            type="text"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Enter printer dimensions"
            value={product?.printed_dimension || 'Not Specified'}
            readOnly
          />
        </div>
      </div>
    </div>    
  


    </div>
</div>

</div>
    );
};

export default ViewProduct;
