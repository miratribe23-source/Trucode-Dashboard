import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import { addMaintainace, fetchMaintenanceType } from "../../api_services/maintainceService";

const MaintainaceCreate = ({ isOpen, setIsOpen }) => {
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const [planTypes, setPlanTypes] = useState();
    const [formData, setFormData] = useState({
        name: "",
        planValidity: "",
        planType: "",
        description: "",
        amount: "",
        preventiveVisits: "",
        correctiveVisits: "",
        gstPercentage: "",
        totalAmount: "",
        status: "active",
    });
    

    const handleInputChange = (e) => {
        const { name, value } = e.target;
    
        // Update form data first
        setFormData(prev => {
            const updatedFormData = { ...prev, [name]: value };
    
            // Extract numeric values for calculation (default to 0 if invalid)
            const amount = parseFloat(updatedFormData.amount) || 0;
            const gstPercentage = parseFloat(updatedFormData.gstPercentage) || 0;
    
            // Calculate totalAmount if both fields have valid numbers
            if (name === 'gstPercentage' || name === 'amount') {
                if (value === '') {
                    updatedFormData.totalAmount = '';
                } else if (!isNaN(amount) && !isNaN(gstPercentage)) {
                    const gstAmount = (amount * gstPercentage) / 100;
                    updatedFormData.totalAmount = amount + gstAmount;
                }
            }
    
            return updatedFormData;
        });
    };
    

    const handlePlanTypeSelect = (type) => {
        setFormData(prev => ({ ...prev, planType: type }));
        setIsDropDownOpen(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
    
 const payload = {
    plan_name: formData.name,
    plan_validity: formData.planValidity,
    plan_type: formData.planType,
    plan_description: formData.description,
    amount: Number(formData.amount),
    gst_per: Number(formData.gstPercentage),
    // total_amount: Number(formData.totalAmount),
    preventive_visits: Number(formData.preventiveVisits),
    corrective_visits: Number(formData.correctiveVisits),
    status: formData.status,
};

    
        try {
            const response = await addMaintainace(payload);
            if (response.status === 200 || response.status === 201) {
                Swal.fire("Success", "Maintainance Added Successfully", "success");
                setFormData({
                    name: "",
                    planValidity: "",
                    planType: "",
                    description: "",
                    amount: "",
                    preventiveVisits: "",
                    correctiveVisits: "",
                    gstPercentage: "",
                    totalAmount: "",
                    status: "active",
                });
                setIsOpen(false);
            } else {
                Swal.fire("Error", "Something went wrong", "error");
            }
        } catch (error) {
            Swal.fire("Error", "Failed to add client", "error");
            console.error("API Error:", error.response?.data || error);
        }
    };


    const fetchPlanType = async()=>{
        const resp = await fetchMaintenanceType();
        setPlanTypes(resp.plan_types);
    }

    useEffect(()=>{
        fetchPlanType();
    },[])
    

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 flex h-full w-screen items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-50 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="relative w-full max-w-lg rounded-lg bg-white p-6 shadow-lg"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">
                            Create Maintenance Plan
                        </h2>

                        <form className="relative space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="block text-sm text-gray-600">Plan Name</label>
                                <input
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600">Plan Validity</label>
                                <input
                                    name="planValidity"
                                    type="text"
                                    value={formData.planValidity}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Plan Validity"
                                />
                            </div>

                            <div className="relative text-gray-600">
                                <label className="block text-sm text-gray-600">Plan Type</label>
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                                    onClick={() => setIsDropDownOpen(!isDropDownOpen)}
                                >
                                    {formData.planType || "Select Plan Type"}
                                    {isDropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                </button>

                                {isDropDownOpen && (
                                    <div className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg">
                                        {planTypes.map((type, index) => (
                                            <div
                                                key={index}
                                                onClick={() => handlePlanTypeSelect(type)}
                                                className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                            >
                                                {type}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-sm text-gray-600">Plan Description</label>
                                    <input
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Plan Description"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">Amount</label>
                                    <input
                                        name="amount"
                                        type="number"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Amount"
                                    />
                                </div>

                                <div>
                                <label className="block text-sm text-gray-600"> GST Amount</label>
                                <input
                                    name="gstPercentage"
                                    type="number"
                                    value={formData.gstPercentage}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter GST Amount"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600"> Total Amount</label>
                                <input
                                    name="totalAmount"
                                    type="number"
                                    value={formData.totalAmount}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Total Amount"
                                />
                            </div>
                                <div>
                                    <label className="block text-sm text-gray-600">No of Preventive Visits</label>
                                    <input
                                        name="preventiveVisits"
                                        type="number"
                                        value={formData.preventiveVisits}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter number"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">No of Corrective Visits</label>
                                    <input
                                        name="correctiveVisits"
                                        type="number"
                                        value={formData.correctiveVisits}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter number"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 flex justify-center gap-4">
                                <button type="submit" className="rounded-md bg-primary px-4 py-2 text-white">
                                    Add
                                </button>
                                <button
                                    type="button"
                                    className="rounded-md bg-gray-300 px-4 py-2 text-gray-700"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

export default MaintainaceCreate;
