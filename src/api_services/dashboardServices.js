import Swal from "sweetalert2";
import instance from "../config/api";

export const getAllCounts = async () => {
    try {

        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/gethomecount`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add current API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};






export const getdashboardfilter = async () => {
    try {
        const response = await instance({
            url: `/api/tickets`,
            method: 'GET',
            params: {
                ticket_status: "Pending",
                year: 2025,
                priority: "high",
                amc_status: "Active",
                service_type_id: 4,
                client_id: 1,
                technician_id: 1
            }
        });

        return response;
    } catch (error) {
        console.log("get dashboard filter API error --->", error);
        return error;
    }
};
