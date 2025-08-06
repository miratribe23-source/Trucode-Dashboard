import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp, IoMdClose } from "react-icons/io";
import { motion } from "framer-motion";
import { addMaintainaceedit, fetchMaintenanceType } from "../../api_services/maintainceService";
import Swal from "sweetalert2";

const MaintainanceEdit = ({ isOpen, setIsOpen, maintainaceData }) => {
    const [isDropDownOpen, setIsDropDownOpen] = useState(false);
    const [planTypes, setPlanTypes] = useState();

    const [formData, setFormData] = useState({
        plan_name: '',
        plan_validity: '',
        plan_type: '',
        plan_description: '',
        amount: '',
        gst_per: '',
        total_amount: '',
        preventive_visits: '',
        corrective_visits: ''
    });

    

    const handlePlanTypeSelect = (type) => {

        setFormData(prev => ({ ...prev, plan_type: type }));
        setIsDropDownOpen(false);
    };

    useEffect(() => {
        if (isOpen && maintainaceData) {
            setFormData({
                plan_name: maintainaceData.plan_name || '',
                plan_validity: maintainaceData.plan_validity || '',
                plan_type: maintainaceData.plan_type || '',
                plan_description: maintainaceData.plan_description || '',
                amount: maintainaceData.amount || '',
                gst_per: maintainaceData.gst_per || '',
                total_amount: maintainaceData.total_amount || '',
                preventive_visits: maintainaceData.preventive_visits || '',
                corrective_visits: maintainaceData.corrective_visits || ''
            });
        }
    }, [isOpen, maintainaceData]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
    
        // Update form data first
        setFormData(prev => {
            const updatedFormData = { ...prev, [name]: value };
    
            // Extract numeric values for calculation (default to 0 if invalid)
            const amount = parseFloat(updatedFormData.amount) || 0;
            const gstPercentage = parseFloat(updatedFormData.gst_per) || 0;
    
            // Calculate totalAmount if both fields have valid numbers
            if (name === 'gst_per' || name === 'amount') {
                if (value === '') {
                    updatedFormData.total_amount = '';
                } else if (!isNaN(amount) && !isNaN(gstPercentage)) {
                    const gstAmount = (amount * gstPercentage) / 100;
                    updatedFormData.total_amount = amount + gstAmount;
                }
            }
    
            return updatedFormData;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { total_amount, ...restFormData } = formData;
            const response = await addMaintainaceedit(restFormData, maintainaceData.id);
            if (response && response.status === 200) {
                Swal.fire("Success", "Client Edited Successfully", "success");
                setIsOpen(false); // Close modal on success
            } else {
                // Handle failure
                console.log('Failed to update:', response);
                Swal.fire("Success", "Client Edited Successfully", "success");
            }
        } catch (error) {
            console.error('Error updating maintenance plan:', error);
            Swal.fire('An error occurred while updating the maintenance plan. Please try again later.');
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
                            onClick={() => {
                                setIsOpen(false);
                            }}
                            className="absolute -right-3 -top-3 rounded-md bg-white p-2 text-gray-800 shadow-md transition-all duration-200 hover:scale-105 hover:shadow-xl"
                        >
                            <IoMdClose />
                        </button>
                        <h2 className="mb-5 text-center text-xl font-medium text-gray-800">Edit Maintainace plan</h2>

                        <form onSubmit={handleSubmit} className="relative space-y-4">
                            <div>
                                <label className="block text-sm text-gray-600"> Plan Name</label>
                                <input 
                                    type="text" 
                                    name="plan_name"
                                    value={formData.plan_name} 
                                    onChange={handleInputChange} 
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600"> Plan validity</label>

                                <input
                                    type="text"
                                    name="plan_validity"
                                    value={formData.plan_validity}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Plan validity"
                                />


                            </div>

                            <div className="relative text-gray-600">
                                <label className="block text-sm text-gray-600"> Plan type</label>
                                <button
                                    type="button"
                                    className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                                    onClick={() => setIsDropDownOpen(!isDropDownOpen)}
                                >
                                    {formData.plan_type || 'Select Plan Type'}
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
                                        type="textarea"
                                        name="plan_description"
                                        value={formData.plan_description}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Plan Description"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">Amount</label>
                                    <input
                                        type="textarea"
                                        name="amount"
                                        value={formData.amount}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter Amount"
                                    />
                                </div>
                                <div>
                                <label className="block text-sm text-gray-600"> GST Amount</label>
                                <input
                                    name="gst_per"
                                    type="number"
                                    value={formData.gst_per}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter GST Amount"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600"> Total Amount</label>
                                <input
                                    name="total_amount"
                                    type="number"
                                    value={formData.total_amount}
                                    onChange={handleInputChange}
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="Enter Total Amount"
                                />
                            </div>
                                <div>
                                    <label className="block text-sm text-gray-600">no of PREVENTIVE VISITS</label>
                                    <input
                                        type="textarea"
                                        name="preventive_visits"
                                        value={formData.preventive_visits}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter no of PREVENTIVE VISITS"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-600">no of Corective VISITS</label>
                                    <input
                                        type="textarea"
                                        name="corrective_visits"
                                        value={formData.corrective_visits}
                                        onChange={handleInputChange}
                                        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                                        placeholder="Enter no of Corective VISITS"
                                    />
                                </div>
                            </div>

                            <div className="mt-4 flex justify-center gap-4">
                                <button
                                    type="submit"
                                    className="rounded-md bg-primary px-4 py-2 text-white"
                                >
                                    Save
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

export default MaintainanceEdit;
