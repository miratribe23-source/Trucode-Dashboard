import { useState } from "react";
import { IoIosArrowDown, IoIosArrowRoundUp } from "react-icons/io";
import {motion } from "framer-motion"
import { useSelector } from "react-redux";
const Dashboardfilters = ({ label, options, selected, setSelected }) => {
    const {dashboardfilter}=useSelector((state)=>state.dashboardfilter
)
    const [dropDownOpen, setIsDropDownOpen] = useState(false);

    return (
        <div className="relative w-64 text-gray-600">
            <label className="block text-sm text-gray-600">{label}</label>
            <button
                type="button"
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                onClick={() => setIsDropDownOpen(!dropDownOpen)}
            >
                {selected || `Select ${label}`}
                {dropDownOpen ? <IoIosArrowRoundUp /> : <IoIosArrowDown />}
            </button>
            {dropDownOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 150 }}
                    className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                >
                    {options.map((option, index) => (
                        <div
                            key={index}
                            className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                            onClick={() => {
                                setSelected(option);
                                setIsDropDownOpen(false);
                            }}
                        >
                            {option}
                        </div>
                    ))}
                </motion.div>
            )}
        </div>
    );
};

export default Dashboardfilters;