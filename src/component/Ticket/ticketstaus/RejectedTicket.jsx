import React, { useState, useRef, useEffect } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import unpaid from "../../../assets/unpaid.png";
import { Link, useNavigate } from "react-router-dom";
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import EditServiceDate from "./EditServiceDate";
import { IoIosArrowDropdown } from "react-icons/io";
import technicianImage from "../../../assets/technician.jpg";
import machineRepairIcon from "../../../assets/machine Repair.png";

function formatTime(dateString) {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const RejectedTicket = ({ ticket, setFetchAgain }) => {
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [openEditServiceDateModal, setOpenEditServiceDateModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const detailsRef = useRef(null);

  function formatDate(dateString) {
    if (!dateString) return "-";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

  function getCityNameFromAddress(address) {
    if (!address) return "";
    const splitAddress = address.split(" ");
    if (splitAddress.length === 1) {
      return address;
    }
    let cityName = splitAddress[splitAddress.length - 1];
    if (cityName === "" || cityName.toLowerCase() === "maharashtra") {
      cityName = splitAddress[splitAddress.length - 2];
    }
    return cityName;
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (detailsRef.current && !detailsRef.current.contains(event.target)) {
        setShowDetails(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  useEffect(() => {
    setTicketId(ticket?.id);
  }, [ticket]);

  const lastAssigned = ticket?.assign_ticket?.[ticket.assign_ticket.length - 1];

  return (
    <>
      <div className="w-full">
        <div ref={detailsRef} className="relative w-full rounded-lg border-gray-200 shadow-2xl border-[1px]">
          <div className="flex min-h-[300px] w-full min-w-full flex-row rounded-lg">
            {/* ==== Disabled Sections START ==== */}
            <div className="flex flex-row w-[73%] opacity-50 pointer-events-none select-none relative">
              {/* Watermark */}
              <div className="flex absolute inset-0 z-50 justify-center items-center pointer-events-none">
                <span
                  style={{
                    fontSize: "4rem",
                    color: "rgba(220,38,38,0.25)", // tailwind red-600, 25% opacity
                    fontWeight: "bold",
                    transform: "rotate(-25deg)",
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    userSelect: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  Rejected
                </span>
              </div>

              {/* ===== Left Section (flag bar) ===== */}
              {ticket?.visit_type_id === 1 ? (
                // Chargeable
                <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#FF850C] text-xs text-white">
                  <span className="flex min-w-[200px] rotate-90 items-center justify-center text-lg font-bold">
                    CHARGEABLE
                  </span>
                </div>
              ) : ticket?.client?.amc_status === "life_time_free" ? (
                // Free Lifetime
                <div className="flex w-8 rotate-180 items-center justify-center rounded-r-lg bg-[#9C27B0] text-xs text-white">
                  <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold">
                    <span>FREE</span>
                    <span>LIFETIME</span>
                  </span>
                </div>
              ) : ticket?.visit_type_id === 2 ? (
                // AMC
                <div className="flex justify-center items-center w-8 text-xs text-white bg-white rounded-r-lg rotate-180">
                  <span className="flex min-w-[200px] rotate-90 items-center justify-center gap-4 text-lg font-bold">
                    AMC
                  </span>
                </div>
              ) : null}

              {/* ===== Middle Section (ticket info) ===== */}
              <div className="flex-start relative my-8 flex w-[48%] max-w-[48%] flex-col justify-start gap-1 border-r-2 border-gray-300 px-6">
                <div className="flex justify-between w-full">
                  <h3 className="text-xl font-bold text-gray-800">#{ticket?.id}</h3>
                  <div className="flex gap-2 items-center mr-2">
                    {lastAssigned?.priority && (
                      <button
                        className={`flex rounded-md p-0.5 text-sm font-bold text-white ${
                          lastAssigned.priority === "High"
                            ? "border-[#F04438] bg-[#F04438]"
                            : lastAssigned.priority === "Medium"
                            ? "border-[#f79009] bg-[#f79009]"
                            : lastAssigned.priority === "Low"
                            ? "border-[#12B76A] bg-[#12B76A]"
                            : "border-gray-300 bg-gray-300 text-black"
                        }`}
                      >
                        {lastAssigned.priority}
                      </button>
                    )}
                    <span className="text-lg text-green-500">
                      <FaCheckCircle size={25} />
                    </span>
                  </div>
                  <div
                    className="inline-flex items-center px-4 font-bold text-white bg-lime-500"
                    style={{
                      clipPath: "polygon(0% 50%, 10px 0%, 100% 0%, 100% 100%, 10px 100%)",
                    }}
                  >
                    <span className="mr-2 w-2 h-2 bg-white rounded-full shadow-sm" />
                    {ticket?.ticket_type_id === 1 ? (
                      <span>Issue</span>
                    ) : ticket?.ticket_type_id === 2 ? (
                      <span>Service</span>
                    ) : null}
                  </div>
                </div>
                <p className="font-bold text-black text-md">
                  Client issue :{" "}
                  <span className="text-gray-500 text-md">
                    {ticket?.issue_description?.length > 30
                      ? ticket?.issue_description.slice(0, 30) + "..."
                      : ticket?.issue_description}
                  </span>
                </p>
              </div>

              {/* ===== Middle Section (client info, assigned status, etc.) ===== */}
              <div className="flex-start relative my-8 flex w-[37%] max-w-[37%] flex-col justify-start gap-1 px-6 ">
                <div className="flex justify-between items-center w-full">
                  <h3 className="text-2xl font-bold text-gray-800">
                    {ticket?.client.client_name}
                  </h3>
                  {ticket?.service_subtype?.sub_service_name == "Chargeable" && (
                    <img src={unpaid} className="rounded-lg" />
                  )}
                </div>
                <h5>
                  {getCityNameFromAddress(ticket?.branch?.branch_address)}
                </h5>
                <p className="text-sm font-medium text-gray-700">
                  Department:{" "}
                  <span className="font-bold text-black">
                    {ticket?.department?.department_name}
                  </span>
                </p>
                <p className="text-sm font-medium text-gray-700">
                  POC:{" "}
                  <span className="font-bold text-black">
                    {ticket?.client.poc_name}
                  </span>
                </p>
                <p className="text-sm font-medium text-gray-700">
                  POC Contact No:{" "}
                  <span className="font-bold text-black">
                    {ticket?.client.poc_mobile_number}
                  </span>
                </p>
                <>
                  <p className="flex flex-row gap-2 text-sm font-medium text-gray-700">
                    Technician Assigned Status:{" "}
                    {ticket?.assign_ticket[
                      ticket?.assign_ticket?.length - 1
                    ]?.technician_assign_status == "Not Accepted" ? (
                      <span className={`font-medium text-yellow-600 rounded-md`}>
                        {
                          ticket?.assign_ticket[
                            ticket?.assign_ticket.length - 1
                          ]?.technician_assign_status
                        }
                      </span>
                    ) : ticket?.assign_ticket[
                        ticket?.assign_ticket?.length - 1
                    ]?.technician_assign_status == "Rejected" ? (
                      <div className="flex flex-row gap-2">
                        <span
                          className={`font-medium text-red-600 underline rounded-md cursor-pointer hover:text-red-500`}
                        >
                          {
                            ticket?.assign_ticket[
                              ticket?.assign_ticket.length - 1
                            ]?.technician_assign_status
                          }
                        </span>
                        <span
                          className={`font-medium underline rounded-md cursor-pointer text-primary hover:scale-105`}
                        >
                          Re-Assign
                        </span>
                      </div>
                    ) : ticket?.assign_ticket[
                        ticket?.assign_ticket?.length - 1
                    ]?.technician_assign_status == "Accepted" ? (
                      <span className={`font-medium text-green-600 rounded-md`}>
                        {
                          ticket?.assign_ticket[
                            ticket?.assign_ticket.length - 1
                          ]?.technician_assign_status
                        }
                      </span>
                    ) : (
                      <span className={`text-sm font-medium underline rounded-md cursor-pointer text-primary hover:scale-105`}>
                        Assign
                      </span>
                    )}
                  </p>
                  {ticket?.assign_ticket[
                    ticket?.assign_ticket?.length - 1
                  ]?.technician_assign_status == "Accepted" && (
                    <p className="text-sm font-medium text-gray-700">
                      Technician Name:{" "}
                      <span className="font-bold text-black">
                        {
                          ticket?.assign_ticket[
                            ticket?.assign_ticket.length - 1
                          ]?.technician?.full_name
                        }
                      </span>
                    </p>
                  )}
                  {ticket?.assign_ticket[
                    ticket?.assign_ticket?.length - 1
                  ]?.created_at && (
                    <p className="text-sm font-medium text-gray-700">
                      Assign date:{" "}
                      <span className="font-bold text-black">
                        {formatDate(
                          ticket?.assign_ticket[
                            ticket?.assign_ticket?.length - 1
                          ]?.created_at
                        )}{" "}
                      </span>{" "}
                    </p>
                  )}
                  {ticket?.assign_ticket[
                    ticket?.assign_ticket?.length - 1
                  ]?.ticket_accept_date && (
                    <p className="text-sm font-medium text-gray-700">
                      Accept Date:{" "}
                      <span className="font-bold text-black">
                        {ticket?.assign_ticket[
                          ticket?.assign_ticket?.length - 1
                        ]?.ticket_accept_date
                          ?.split(" ")[0]
                          ?.split("-")
                          ?.reverse()
                          ?.join("-")}
                      </span>
                    </p>
                  )}
                  {ticket?.assign_ticket[ticket?.assign_ticket?.length - 1] &&
                    ticket?.assign_ticket[
                      ticket?.assign_ticket.length - 1
                    ]?.technician_assign_status === "Accepted" && (
                      <div className="flex items-center text-sm font-medium text-gray-700">
                        <span className="mr-0">
                          Service Date:
                          <span className="ml-1 font-bold text-black">
                            {ticket?.service_request_date
                              ?.split("-")
                              .reverse()
                              .join("-") ||
                              "N/A" ||
                              ticket?.assign_ticket[
                                ticket?.assign_ticket.length - 1
                              ].technician_service_date}
                          </span>
                        </span>
                        <button className="hover:bg-primary-dark flex cursor-pointer items-center rounded-md px-3 py-1.5 text-sm text-primary transition">
                          <PencilSquareIcon className="mr-2 w-4 h-4" />
                          <span>Editz</span>
                        </button>
                      </div>
                    )
                  }
                </>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: showDetails ? 1 : 0,
                    y: showDetails ? 0 : -20,
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-[-10rem] left-1 z-50 flex h-40 w-[98%] flex-col items-start justify-between rounded-md bg-white p-4 text-sm font-medium shadow-xl"
                >
                  <p className="font-normal text-gray-700">
                    {
                      ticket?.assign_ticket[
                        ticket?.assign_ticket.length - 1
                      ]?.rejected_reason
                    }
                  </p>
                  <p className="font-normal text-gray-700">
                    Technician Name :{" "}
                    <span className="font-medium text-black">
                      {
                        ticket?.assign_ticket[
                          ticket?.assign_ticket.length - 1
                        ]?.technician?.full_name
                      }
                    </span>
                  </p>
                </motion.div>
                <button
                  className="flex items-center py-2 text-gray-700 rounded-lg transition"
                >
                  Technician Assign History
                  <IoIosArrowDropdown
                    className={`text- ml-2 h-5 w-5 transform text-black transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
              </div>
            </div>
            {/* ==== Disabled Sections END ==== */}

            {/* ==== ENABLED SECTION (Right Card) ==== */}
            <div className="flex-start relative flex w-[27%] min-w-[25%] max-w-[27%] flex-col justify-start gap-1 overflow-hidden rounded-r-lg bg-[#3a3a3a] py-7">
              <div className="px-6 border-b-2">
                <div className="flex flex-col gap-1 items-start mb-1 text-sm">
                  <h3 className="max-w-full text-sm font-medium text-white truncate">
                    Created at {formatDate(ticket?.created_at)}
                  </h3>
                  <h3 className="max-w-full text-sm font-medium text-white truncate">
                    {formatTime(ticket?.created_at)}
                  </h3>
                </div>
              </div>
              <div className="flex flex-col gap-1 items-start px-6 mt-1 text-white">
                <p className="max-w-full text-sm font-medium truncate">
                  Ticket Status: {ticket?.ticket_status}
                </p>
                <p className="max-w-full text-sm font-medium truncate">
                  AMC Status:{" "}
                  <span>
                    {ticket?.amc_status === "N/A"
                      ? "-"
                      : ticket?.amc_status}
                  </span>
                </p>
                <p className="max-w-full text-sm font-medium truncate">
                  Service Type:{" "}
                  <span>
                    {ticket?.service_subtype?.sub_service_name}
                  </span>
                </p>
                <p className="max-w-full text-sm font-medium truncate">
                  Raised By: <span>{ticket?.raised_by}</span>
                </p>
                <Link
                  to={`/viewticket/${ticket?.id}`}
                  state={{ ticket }}
                  className="inline-block max-w-full text-sm font-medium text-white underline truncate underline-offset-2 hover:underline"
                >
                  View Details
                </Link>
              </div>
              {ticket?.resolution_type == 1 && (
                <div className="flex absolute right-2 bottom-2 items-center pointer-events-none">
                  <div className="flex items-center justify-center rounded-full bg-[#E0D4F5] p-2">
                    <img
                      src={machineRepairIcon}
                      alt="Machine Repair Icon"
                      className="object-contain w-8 h-8"
                    />
                  </div>
                  <div className="-ml-2 rounded-r-full border border-gray-300 bg-[#F5F5F5] px-3 py-1 shadow-sm">
                    <span className="text-sm font-medium text-[#993EB2]">
                      Machine Repair
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <EditServiceDate
            isOpen={openEditServiceDateModal}
            setIsOpen={setOpenEditServiceDateModal}
            setFetchAgain={setFetchAgain}
          />
        </div>
        <AnimatePresence>
          {isOpen && (
            <div className="flex flex-col items-center mt-4 w-full">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="px-4 w-full max-w-5xl"
              >
                <div className="relative p-4 w-full">
                  {ticket.assign_ticket.length <= 0 ? (
                    <div className="flex flex-row justify-center items-center">
                      <img
                        src={technicianImage}
                        alt=""
                        className="w-14 h-14"
                      />
                      <p>No history available.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto w-full">
                      <div className="flex gap-4 w-max">
                        {ticket?.assign_ticket.map((item, idx) => (
                          <div
                            key={idx}
                            className="min-w-[300px] max-w-[300px] flex-shrink-0 rounded-2xl border border-gray-200 bg-[#e3eeee] p-3 shadow-md dark:border-gray-700 dark:bg-gray-800"
                          >
                            <div className="flex flex-col space-y-2">
                              <p>
                                <strong>Technician:</strong>{" "}
                                {item?.technician?.full_name}
                              </p>
                              <p>
                                <strong>Priority:</strong>{" "}
                                {item?.priority}
                              </p>
                              <p>
                                <strong>Rejected:</strong>{" "}
                                {item?.rejected_reason}
                              </p>
                              <p>
                                <strong>Service Date:</strong>{" "}
                                {formatDate(item?.technician_service_date)}
                              </p>
                              <p>
                                <strong>Accept Date:</strong>{" "}
                                {formatDate(item?.ticket_accept_date)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default RejectedTicket;
