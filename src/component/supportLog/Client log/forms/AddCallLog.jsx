import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { motion } from "framer-motion";
import { getCallStatusAPI } from "../../../../api_services/callSupportService";
import Swal from "sweetalert2";
import { postCallLogAPI } from "../../../../api_services/callLogService";
import { constructNow } from "date-fns";

const districts = [
    "Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed",
    "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli",
    "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur",
    "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded",
    "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani",
    "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara",
    "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim",
    "Yavatmal",
];

const AddCallLog = ({ isOpen, setIsOpen, clientLogId,  setClientLogId,  }) => {

    console.log("44444444444444444333",clientLogId)
    const [dropDownOpen, setDropDownOpen] = useState(false);
    const [callStatus, setCallStatus] = useState("");
    const [callStatusName, setCallStatusName] = useState();

    const [searchQuery, setSearchQuery] = useState("");
    const [allStatus,setAllStatus] = useState();
    const [date, setDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [startPeriod, setStartPeriod] = useState("AM");
    const [endPeriod, setEndPeriod] = useState("AM");
    const [remarks, setRemarks] = useState("");
    const [callSupportId,setCallSupportId]=useState()

    const [errors, setErrors] = useState({});

    const filteredDistricts = districts.filter((district) =>
        district.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const validateForm = () => {
        let newErrors = {};
console.log("Selected Distric", callStatus);
        if (!date) newErrors.date = "Date is required";
        if (!startTime) newErrors.startTime = "Start time is required";
        if (!endTime) newErrors.endTime = "End time is required";
        if (!callStatus) newErrors.callStatus = "Call status is required";
        if (!remarks.trim()) newErrors.remarks = "Remarks are required";
        console.log("New Errors", newErrors);
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        console.log("Errors", errors);
        console.log({
            date,
            startTime: `${startTime} ${startPeriod}`,
            endTime: `${endTime} ${endPeriod}`,
            callStatus: callStatus,
            remarks,
            clientLogId,
            callSupportId
        });
        if (!validateForm()) return;

        const formatTime = (time, period) => {
            let [hours, minutes] = time.split(":").map(Number);
            if (period === "PM" && hours !== 12) hours += 12;
            if (period === "AM" && hours === 12) hours = 0;
            return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:00`;
        };
    
        const formattedStartTime = formatTime(startTime, startPeriod);
        const formattedEndTime = formatTime(endTime, endPeriod);
    
        // Calculate call duration in seconds
        const start = new Date(`${date} ${formattedStartTime}`);
        const end = new Date(`${date} ${formattedEndTime}`);
        const callDuration = Math.floor((end - start) / 1000);
    
        const data = {
            client_log_id: clientLogId,
            call_support_id: callSupportId,
            call_date: date,
            call_start_time: formattedStartTime,
            call_end_time: formattedEndTime,
            call_duration: callDuration,
            call_status_id: callStatus,
            status: 1, // Assuming status should always be 1
            remarks
        };
        console.log("Final payload???????????", data);
        const response = await postCallLogAPI(data);
        if (response.status == 201) {
            Swal.fire({
                title: `Success`,
                text: "Call Log Added Successfully",
                icon: "success",
                draggable: true,
            });
            setIsOpen(false);

            setCallSupportId();
            setClientLogId();
            setRemarks("");
            setEndPeriod("");
            setStartPeriod("");
            setEndTime("");
            setStartTime("");
            setCallStatusName("");
            setCallStatus("");
        } else {
            Swal.fire({
                text: `${response.response.data.errors}`,
                icon: "error",
                draggable: true,
            });
        }
           

        
        };
    const getAllCallStatus = async() =>{
        const response = await getCallStatusAPI();
        console.log("Response 1 2 3", response);
        setAllStatus(response.data);
    }
    useEffect(()=>{
        getAllCallStatus();
    },[]);
    
     useEffect(() => {
            const call_support_id = localStorage.getItem("call_support_id");
            console.log("call_support_id",call_support_id)
                setCallSupportId(call_support_id)
        }, []);

    return (
        <form className="relative space-y-4" onSubmit={handleSubmit}>
            {/* Date Input */}
            <div>
                <label className="block text-sm text-gray-600">Date</label>
                <input
                    type="date"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                {errors.date && <p className="text-xs text-red-500">{errors.date}</p>}
            </div>

            {/* Start Time & End Time */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex gap-2">
                    <div className="w-2/3">
                        <label className="block text-sm text-gray-600">Start Time</label>
                        <input
                            type="time"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                        />
                        {errors.startTime && <p className="text-xs text-red-500">{errors.startTime}</p>}
                    </div>
                    <div className="w-1/3">
                        <label className="block text-sm text-gray-600">AM/PM</label>
                        <select
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                            value={startPeriod}
                            onChange={(e) => setStartPeriod(e.target.value)}
                        >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-2">
                    <div className="w-2/3">
                        <label className="block text-sm text-gray-600">End Time</label>
                        <input
                            type="time"
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                        />
                        {errors.endTime && <p className="text-xs text-red-500">{errors.endTime}</p>}
                    </div>
                    <div className="w-1/3">
                        <label className="block text-sm text-gray-600">AM/PM</label>
                        <select
                            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                            value={endPeriod}
                            onChange={(e) => setEndPeriod(e.target.value)}
                        >
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Call Status Dropdown */}
            <div className="text-gray-600">
                <label className="block text-sm text-gray-600">Call Status</label>
                <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:ring-2 focus:ring-primary"
                    onClick={() => setDropDownOpen(!dropDownOpen)}
                >
                    {callStatusName || "Select Call Status"}
                    {dropDownOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </button>

                {dropDownOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "spring", stiffness: 150 }}
                        className="absolute z-10 mt-1 max-h-40 w-full overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg"
                    >
                        {/* <input
                            type="text"
                            placeholder="Search..."
                            className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        /> */}
                        <div
                                                    
                                                    className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                                    onClick={() => {
                                                        setCallStatus("");
                                                        setCallStatusName();
                                                        setDropDownOpen(false);
                                                        setSearchQuery("");
                                                    }}
                                                >
                                                  Call Status
                                                </div>
                        {allStatus.map((cs) => (
                            <div
                                key={cs.id}
                                className="cursor-pointer px-3 py-2 text-sm hover:bg-gray-100"
                                onClick={() => {
                                    setCallStatus(cs.id);
                                    setDropDownOpen(false);
                                    setSearchQuery("");
                                    setCallStatusName(cs.call_status_name);
                                }}
                            >
                                {cs.call_status_name}
                            </div>
                        ))}
                        
                    </motion.div>
                )}
                {errors.callStatus && (
                            <p className="text-xs text-red-500 px-3 py-2">{errors.callStatus}</p>
                        )}
            </div>

            {/* Remarks */}
            <div>
                <label className="block text-sm text-gray-600">Remarks</label>
                <textarea
                    rows="3"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-primary"
                    placeholder="Enter remarks"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                ></textarea>
                {errors.remarks && <p className="text-xs text-red-500">{errors.remarks}</p>}
            </div>

            {/* Buttons */}
            <div className="mt-4 flex justify-center gap-4">
                <button type="submit" className="bg-primary text-white px-4 py-2 rounded-md">Add</button>
                <button type="button" className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md" onClick={() => setIsOpen(false)}>Cancel</button>
            </div>
        </form>
    );
};

export default AddCallLog;
