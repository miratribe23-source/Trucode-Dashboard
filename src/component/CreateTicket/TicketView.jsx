import React, { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

const TicketView = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const ticket ={
        id: "2023-CS123",
        title: "Ink slot damaged in the barcode printing machine ?",
        description:
          "The machine fails to detect the paper, or the paper is not processed correctly during printing.",
        status: "On Going",
        priority: "Medium",
        type: "Chargeable",
        amcStatus: "Active",
        assignedStatus: "John Snow",
        poc: "Laxman",
        poc_number:"7272343434",
        department: "Design",
        color: "blue",
      }
    return (
        <div className="relative z-[60]">
            <div className="flex min-h-[210px] w-full max-w-[1200px] flex-row rounded-lg  bg-white">
                <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#9C27B0] text-xs text-white">
                    <span className="flex min-w-[200px] rotate-90 items-center justify-center text-lg font-bold">FREE LIFETIME</span>
                </div>

                <div className="flex-start my-5 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 border-r-2 border-gray-300 px-6 relative">
                    <div className="flex justify-between">
                        <h3 className="text-xl font-bold text-gray-800">#{ticket.id}</h3>
                        <button
                            className={`flex rounded px-2 py-1 text-sm font-bold ${
                                ticket.priority === "High" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                            }`}
                        >
                            {ticket.priority}
                        </button>
                        <span className="mr-6 text-lg text-green-500">
                            <FaCheckCircle size={30} />
                        </span>
                    </div>
                    <h4 className="flex items-center text-lg font-bold text-gray-900">{ticket.title}</h4>
                    <p className="text-md text-gray-500">{ticket.description}</p>

                   

                   
                </div>

                <div className="flex-start my-5 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 px-6">
                    <h3 className="text-2xl font-bold text-gray-800">Mourya Steels</h3>
                    <p className="text-md font-bold text-gray-900">{ticket.companyName}</p>
                    <p className="text-sm font-medium text-gray-700">
                        Department: <span className="font-bold text-black">{ticket.department}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC: <span className="font-bold text-black">{ticket.poc}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">
                        POC Contact No: <span className="font-bold text-black">{ticket.poc_number}</span>
                    </p>
                    <p className="text-sm font-medium text-gray-700">Technician Service Date: {ticket.serviceDate || "-"}</p>
                    <p className="text-sm font-medium text-gray-700">
                        Technician Assigned Status:{" "}
                        <span
                            className={`rounded-md px-2 py-1 font-light ${
                                ticket.assignedStatus === "Not Assigned" ? "bg-red-200 text-red-600" : "bg-green-300 text-green-600"
                            }`}
                        >
                            {ticket.assignedStatus}
                        </span>
                    </p>
                </div>

                <div className="flex-start flex w-[25%] max-w-[25%] flex-col justify-start gap-1 rounded-r-lg bg-primary py-5">
                    <div className="border-b-2 px-6">
                        <div className="text-md mb-1 flex flex-col items-start gap-1">
                            <h3 className="font-medium text-white">Created at : 04-01-2025</h3>
                            <h3 className="font-medium text-white">12:45 PM</h3>
                        </div>
                    </div>
                    <div className="mt-1 flex flex-col items-start gap-1 px-6 text-white">
                        <div className="text-md">Ticket Status: {ticket.status}</div>
                        <p className="text-md">
                            AMC Status: <span>{ticket.amcStatus}</span>
                        </p>
                        <a
                            href="#"
                            className="text-md inline-block text-white underline underline-offset-2 hover:underline"
                        >
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TicketView;

