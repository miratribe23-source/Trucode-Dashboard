import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { getClientBranchesAPI, getBranchWiseDepartments, getDepartmentwiseProducts, addProduct } from "../../../api_services/departmentService";
import { useLocation } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format } from "date-fns";
import Swal from "sweetalert2";
import { getAllProductsAPI } from "../../../api_services/productService";
import { collapse } from "@material-tailwind/react";
import { getCurrentClientAPI } from "../../../api_services/clientServices";

const PrinterAdd = ({ printerForm, setOpenPrinterForm,setFetchProductsAgain}) => {
    const location = useLocation();
    const client_id = location?.pathname?.split("/")[2];
    // ✅ State for form data
    const [branches, setBranches] = useState();
    const [departments, setDepartments] = useState();
    const [products, setProducts] = useState();
    const [AmcStatusInfo, setAmcStatusInfo] = useState("");

    const [formData, setFormData] = useState({
        client_id: parseInt(client_id, 10) || 0, // Convert to integer, default to 0 if NaN
        branch_id: "",
        department_id: "",
        product_id: "",
        product_invoice_number: "",
        unique_code: "",
        barcode_number:"",
        // purchase_date: "",
        status: 1,

        // Other fields
        // amc_start_date: "",
        // amc_end_date: "",
         warranty_start_date: "",
        warranty_end_date: "",
        installation_date: "",
        purchase_date: "",
    });

    // ✅ State for errors
    const [errors, setErrors] = useState({});

    // ✅ Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: ["client_id", "branch_id", "department_id", "product_id"].includes(name)
                ? parseInt(value, 10) || 0 // Convert only numeric fields
                : value,
        }));
    };

    // ✅ Handle form submission
    const handleSubmit = async (e) => {
        console.log("submitting..bro");
        e.preventDefault();

        // console.log("sumbitting",formData)

        let validationErrors = {};
        console.log("One");
        if (!formData.branch_id) validationErrors.branch_id = "Branch is required";
        if (!formData.department_id) validationErrors.department_id = "Department  is required";
        if (!formData.product_id) validationErrors.product_id = "product is required";
        if (!formData.product_invoice_number) validationErrors.product_invoice_number = "Product Invoice Number is required";
        if (!formData.unique_code) validationErrors.unique_code = "Unique Code is required";
        // if (AmcStatusInfo == "regular") {
        //     if (!formData.amc_start_date) validationErrors.amc_start_date = "AMC start date is required";
        //     if (!formData.amc_end_date) validationErrors.amc_end_date = "AMC end date is required";
        // }

        if (!formData. warranty_start_date) validationErrors. warranty_start_date = "Warrenty start date is required";
        if (!formData.warranty_end_date) validationErrors.warranty_end_date = "Warrenty end date is required";
        if (!formData.installation_date) validationErrors.installation_date = "Installation date is required";
        if (!formData.purchase_date) validationErrors.purchase_date = "Purchase date is required";
        // if (formData.amc_start_date && formData.amc_end_date && formData.amc_start_date === formData.amc_end_date) {
        //     validationErrors.amc_start_date = "AMC start date & end date should not be the same";
        //     validationErrors.amc_end_date = "AMC start date & end date should not be the same";
        // }

        if (formData. warranty_start_date === formData.warranty_end_date) {
            validationErrors. warranty_start_date = "Warrenty start date & end date should not be same";
            validationErrors.warranty_end_date = "Warrenty start date & end date should not be same";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            console.log("errors are", errors);
            return;
        }

       

        console.log("two");
        console.log("after submitting the form the values would be", formData);
        let productResp;
        formData.unique_code = formData.unique_code;
        formData.product_invoice_number = parseInt(formData.product_invoice_number);
        console.log("after deleting values", formData);

        try {
            console.log("FormData is Here DUDE----->",formData)
            productResp = await addProduct(formData);
            console.log("product resp ishre00", productResp.data.data);
            console.log("product resp ishre01", productResp.data);
            console.log("product resp ishre02", productResp);

            if (productResp.status === 201) {
                await Swal.fire("Success", "product added successfully!", "success");
                setFetchProductsAgain((prev)=>!prev);

                setFormData({
                    client_id: client_id,
                    branch_id: "",
                    department_id: "",
                    product_id: "",
                    product_invoice_number: "",
                    unique_code: "",
                    purchase_date: "",
                    status: 1,
                     warranty_start_date: "",
                    warranty_end_date: "",
                });
                (true);
                setOpenPrinterForm(false);
            }
        } catch (error) {
            Swal.fire({
                text: productResp.message,
                icon: "error",
                draggable: true,
            });
        }

        console.log("Form submitted:", formData, productResp);
        // setErrors({});
    };

    //this is for fetching the branches
    useEffect(() => {
        fetchBranches(client_id);
        fetchClientInfo();
    }, [client_id]);

    const fetchClientInfo = async () => {
        const clientInfo = await getCurrentClientAPI(client_id);
        setAmcStatusInfo(clientInfo?.data?.amc_status);
    };
    const fetchBranches = async (client_id) => {
        try {
            let id = client_id;
            const response = await getClientBranchesAPI(id); // Replace with your API
            console.log("Client Branches", response.data.branches);
            setBranches(response.data.branches);
        } catch (error) {
            console.error("Error fetching branches:", error);
        }
    };
    //   this is for to fetch the second api to fetch  the department by branch
    // Fetch departments when branch_id changes

    useEffect(() => {
        const fetchDepartments = async () => {
            console.log("yoour branch id is here", formData.branch_id);
            if (formData.branch_id) {
                try {
                    const response = await getBranchWiseDepartments(formData.branch_id);
                    setDepartments(response.data.department);
                } catch (error) {
                    console.error("Error fetching departments:", error.message);
                }
            }
        };

        fetchDepartments();
    }, [formData.branch_id]);

    //this is for to fetch all the products
    useEffect(() => {
        const fetchProducts = async () => {
            console.log("yoour department id is here", formData.department_id);
            if (formData.department_id) {
                try {
                    const response = await getAllProductsAPI(formData.department_id);
                    console.log("0000000000000000000", response.data.data);
                    setProducts(response.data.data.data || []);
                } catch (error) {
                    console.error("Error fetching departments:", error.message);
                }
            }
        };

        fetchProducts();
    }, [formData.department_id]);

    return (
        <>
            {printerForm && (
                <div className="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center overflow-auto bg-black bg-opacity-50 p-4 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative top-14 mb-24 mt-32 w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setOpenPrinterForm(false)}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>

                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Add Printer</h2>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            {/* Branch */}

                            <div>
                                <label className="block text-sm text-gray-600">Branch</label>
                                <select
                                    name="branch_id"
                                    value={formData.branch_id}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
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

                            {/* DPOC Name departments */}
                            <div>
                                <label className="block text-sm text-gray-600">Department</label>
                                <select
                                    name="department_id"
                                    value={formData.department_id}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Select Department</option>
                                    {departments?.map((dept) => (
                                        <option
                                            key={dept.id}
                                            value={dept.id}
                                        >
                                            {dept.department_name}
                                        </option>
                                    ))}
                                </select>
                                {errors.department_id && <p className="text-red-500">{errors.department_id}</p>}
                            </div>

                            {/* this is for the product dropdown (products are department wise ) */}

                            <div>
                                <label className="block text-sm text-gray-600">Product</label>
                                <select
                                    name="product_id"
                                    value={formData.product_id}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Select Product</option>
                                    {products?.map((product) => (
                                        <option
                                            key={product.id}
                                            value={product.id}
                                        >
                                            {product.product_name}
                                        </option>
                                    ))}
                                </select>
                                {errors.product_id && <p className="text-red-500">{errors.product_id}</p>}
                            </div>

                            {/* DPOC Invoice number  */}
                            <div>
                                <label className="block text-sm text-gray-600">Product Invoice Number</label>
                                <input
                                    type="text"
                                    name="product_invoice_number"
                                    value={formData.product_invoice_number}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                {errors.product_invoice_number && <p className="text-red-500">{errors.product_invoice_number}</p>}
                            </div>

                            {/* Unique code */}
                            <div>
                                <label className="block text-sm text-gray-600">Unique Code </label>
                                <input
                                    type="text"
                                    name="unique_code"
                                    value={formData.unique_code}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                {errors.unique_code && <p className="text-red-500">{errors.unique_code}</p>}
                            </div>

                            {/*  ************** this  is for Barcode Number ************* */}
                            <div>
                                <label className="block text-sm text-gray-600">Barcode Number </label>
                                <input
                                    type="text"
                                    name="barcode_number"
                                    value={formData.barcode_number}
                                    onChange={handleChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                {errors.unique_code && <p className="text-red-500">{errors.unique_code}</p>}
                            </div>


                            {/*  ***************  Purchase Date and Installation Date ************************ */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-600">Purchase Date</label>
                                    <DatePicker
                                        selected={formData.purchase_date ? new Date(formData.purchase_date) : null}
                                        onChange={(date) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                purchase_date: date ? format(date, "yyyy-MM-dd") : "",
                                            }))
                                        }
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                        maxDate={new Date()}  
                                    />
                                    {errors.purchase_date && <p className="text-red-500">{errors.purchase_date}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600"> Installation Date</label>
                                    <DatePicker
                                        selected={formData.installation_date ? new Date(formData.installation_date) : null}
                                        onChange={(date) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                installation_date: date ? format(date, "yyyy-MM-dd") : "",
                                            }))
                                        }
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                    />
                                    {errors.installation_date && <p className="text-red-500">{errors.installation_date}</p>}
                                </div>
                            </div>

                            {/* AMC Start and End Date  */}
                            {/* {AmcStatusInfo && AmcStatusInfo === "regular" && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm text-gray-600">AMC Start Date</label>
                                        <DatePicker
                                            selected={formData.amc_start_date ? new Date(formData.amc_start_date) : null}
                                            onChange={(date) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    amc_start_date: date ? format(date, "yyyy-MM-dd") : "",
                                                }))
                                            }
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="Select a date"
                                        />
                                        {errors.amc_start_date && <p className="text-red-500">{errors.amc_start_date}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm text-gray-600">AMC End Date</label>
                                        <DatePicker
                                            selected={formData.amc_end_date ? new Date(formData.amc_end_date) : null}
                                            onChange={(date) =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    amc_end_date: date ? format(date, "yyyy-MM-dd") : "",
                                                }))
                                            }
                                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                            dateFormat="yyyy-MM-dd"
                                            placeholderText="Select a date"
                                        />
                                        {errors.amc_end_date && <p className="text-red-500">{errors.amc_end_date}</p>}
                                    </div>
                                </div>
                            )} */}

                            {/*  ***************  following is for the Warrentry date   ************************** */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm text-gray-600">Warrenty Start Date</label>
                                    <DatePicker
                                        selected={formData. warranty_start_date ? new Date(formData. warranty_start_date) : null}
                                        onChange={(date) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                 warranty_start_date: date ? format(date, "yyyy-MM-dd") : "",
                                            }))
                                        }
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                    />
                                    {errors. warranty_start_date && <p className="text-red-500">{errors. warranty_start_date}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">Warrenty End Date</label>
                                    <DatePicker
                                        selected={formData.warranty_end_date ? new Date(formData.warranty_end_date) : null}
                                        onChange={(date) =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                warranty_end_date: date ? format(date, "yyyy-MM-dd") : "",
                                            }))
                                        }
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        dateFormat="yyyy-MM-dd"
                                        placeholderText="Select a date"
                                    />
                                    {errors.warranty_end_date && <p className="text-red-500">{errors.warranty_end_date}</p>}
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full rounded bg-primary py-2 text-white hover:bg-primary"
                            >
                                Add Printer
                            </button>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default PrinterAdd;
