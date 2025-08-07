import React, { useEffect, useRef, useState } from "react";
import SingleTicket from "./SingleTicket";
import { getAllPreventiveTickets, getAllTicketCountForPreventive } from "../../api_services/preventiveTicketServices";
import TechnicianSkeleton from "../Technician/Loaders/TechnicianSkeleton";
import { useDispatch, useSelector } from "react-redux";
import { setPreventiveTicketData } from "../../store/preventiveTicketSlice/preventiveSlice";
import PreventiveFilters from "./PreventiveFilters";
import Pagination from "../UiComponents/Pagination";
import { useSearchParams } from "react-router-dom";
import { setTicketStatus } from "../../store/preventiveTicketSlice/PreventvieFilter";
import NoDataFound from "../UiComponents/NoDataFound";
const Ticket = () => {
    const [fetchingData, setFetchingData] = useState(false);
    const [fetchAgain, setFetchAgain] = useState(false);
    const [fetchTickets, setFetchTickets] = useState(false);
    const [pageInfo, setPageInfo] = useState({ currentPage: "", totalPages: "" });
    const [ticketCount, setTicketCount] = useState(null);
    const [activeMe, setActiveMe] = useState("");
    const dispatch = useDispatch();
    const ticketData = useSelector((state) => state.preventiveTickets.data);
    const ticketFilterData = useSelector((state) => state.preventiveFilter);

    const [resolutionType, setResolutionType] = useState(0);
    const [searchParams] = useSearchParams();
    const selectedDate = searchParams.get("date");

    const handleSmallFilter = (status) => {
        setActiveMe(status); // 👈 else select new one

        if (status === "Repair") {
            setResolutionType(1);
            if (resolutionType == 0) {
                setResolutionType(1);
            } else {
                setResolutionType(0);
            }
        }
        dispatch(setTicketStatus(status));
    };
    const fetchAllPreventiveTicketData = async () => {
        const params = {};
        if (resolutionType == 1) {
            params.resolution_type = 1;
        }
        if (resolutionType == 0) {
            if (ticketFilterData.ticket_status) {
                params.ticket_status = ticketFilterData.ticket_status;
            }
        }

        if (selectedDate) {
            params.service_request_date = selectedDate;
        }

        if (ticketFilterData.priority) {
            params.priority = ticketFilterData.priority;
        }

        if (ticketFilterData.client_id) {
            params.client_id = ticketFilterData.client_id;
        }

        if (ticketFilterData.technician_id) {
            params.technician_id = ticketFilterData.technician_id;
        }
        if (ticketFilterData.year) {
            params.year = ticketFilterData.year;
        }
        if (pageInfo.currentPage) {
            params.page = pageInfo.currentPage;
        }

        setFetchingData(true);
        try {
            const response = await getAllPreventiveTickets(params);
            setPageInfo({ currentPage: response.data.current_page, totalPages: response.data.last_page });

            dispatch(setPreventiveTicketData({ data: response.data.data }));
        } catch (error) {
            console.log("error", error);
        } finally {
            setFetchingData(false);
        }
    };
    const fetchAllPreventiveCount = async () => {
        try {
            const response = await getAllTicketCountForPreventive();
            setTicketCount(response.data.status_counts);
        } catch (error) {}
    };

    useEffect(() => {
        fetchAllPreventiveTicketData();
        fetchAllPreventiveCount();
    }, [fetchAgain, ticketFilterData, selectedDate, pageInfo.currentPage, fetchTickets, resolutionType]);

    useEffect(() => {
        // Request permission for notifications
        if (Notification.permission !== "granted") {
            Notification.requestPermission();
        }

        // Initialize Pusher
        const pusher = new Pusher("eca8cff43226be7b7255", {
            cluster: "ap2",
            encrypted: true,
        });

        // Subscribe to the 'chat' channel
        const channel = pusher.subscribe("client_log");

        // Listen for 'new-message' event
        channel.bind("clientlog.update", (data) => {
            setFetchTickets((prev) => !prev);
        });

        // Cleanup
        return () => {
            channel.unbind_all();
            channel.unsubscribe();
        };
    }, []);

    return (
        <div className="flex flex-col mt-4 w-full bg-white rounded-md shadow-2xl">
            <PreventiveFilters />
            <div className="mx-2">
                <div className="flex flex-col gap-2 items-start w-full sm:w-auto sm:flex-row sm:items-center sm:gap-4">
                    <h2
                        className={`cursor-pointer rounded-md px-2 py-2 text-sm font-medium ${activeMe === "New" ? "bg-blue-500 text-gray-700" : "bg-blue-100 text-primary"}`}
                        onClick={(e) => handleSmallFilter("New")}
                    >
                        New : {ticketCount?.[0]?.count}
                    </h2>

                    <h2
                        className={`cursor-pointer rounded-md bg-red-100 px-2 py-2 text-sm font-medium ${activeMe === "Pending" ? "bg-red-500 text-gray-700" : "bg-red-100 text-red-500"}`}
                        onClick={(e) => handleSmallFilter("Pending")}
                    >
                        Pending : {ticketCount?.[1]?.count}
                    </h2>

                    <h2
                        className={`cursor-pointer rounded-md px-2 py-2 text-sm font-medium ${activeMe === "Ongoing" ? "bg-yellow-500 text-gray-700" : "bg-yellow-100 text-yellow-500"}`}
                        onClick={(e) => handleSmallFilter("Ongoing")}
                    >
                        On-going : {ticketCount?.[2]?.count}
                    </h2>

                    <h2
                        className={`cursor-pointer rounded-md px-2 py-2 text-sm font-medium ${activeMe === "Closed" ? "bg-green-500 text-gray-700" : "bg-green-100 text-green-500"}`}
                        onClick={(e) => handleSmallFilter("Closed")}
                    >
                        Completed : {ticketCount?.[3]?.count}{" "}
                    </h2>
                    {/* this is for machine repair count */}
      
                    <h2
                        className={`cursor-pointer rounded-md px-2 py-2 text-sm font-medium ${activeMe === "Repair" ? "bg-[#c764e6] text-gray-700" : "bg-[#C88FD9] text-[#993EB2]"}`}
                        onClick={(e) => handleSmallFilter("Repair")}
                    >
                        Repair : {ticketCount?.[4]?.count}
                    </h2>
                    <h2
                        className={`cursor-pointer rounded-md px-2 py-2 text-sm font-medium ${activeMe === "Unresolvable" ? "bg-[#8ea6c7] text-gray-700":"bg-[#c5d0df] text-[#6581a8]"}`}
                        onClick={(e) => handleSmallFilter("Unresolvable")}
                    >
                        Unresolvable : {ticketCount?.[4]?.count}{" "}

                    </h2>
                </div>
                <table className="w-full text-left border-separate table-auto border-spacing-y-4">
                    <tbody>
                        {fetchingData ? (
                            <tr>
                                <td colSpan="100%">
                                    <TechnicianSkeleton />
                                </td>
                            </tr>
                        ) : ticketData && ticketData.length > 0 ? (
                            ticketData.map((ticket, index) => (
                                <SingleTicket
                                    key={index}
                                    ticket={ticket}
                                    setFetchAgain={setFetchAgain}
                                />
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="py-6 text-center text-gray-500"
                                >
                                    <NoDataFound />
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <div className="flex justify-end items-end w-full">
                <Pagination
                    currentPage={pageInfo.currentPage}
                    totalPages={pageInfo.totalPages}
                    onPageChange={(page) => {
                        setPageInfo((prev) => ({
                            ...prev,
                            currentPage: page,
                        }));
                    }}
                />
            </div>
        </div>
    );
};

export default Ticket;
