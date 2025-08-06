import instance from "../config/api";
import fileInstance from "../config/fileApi";


export const addTicketAPI = async (data) => {
    try {
        console.log("add tickets API console--->", data);

        const response = await instance({
            url: `/api/tickets`, // API endpoint for products
            method: 'POST',
            data: data
        });

        console.log("add tickets API response--->", response);
        return response;
    } catch (error) {
        console.log("add tickets API error--->", error);
        return error;
    }
};



export const getAllTickets = async (params) => {
    try {
        console.log("Params", params);
        const response = await instance({
            url: `/api/tickets`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
            params: params
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get all ticktes API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllTicketsById = async (id) => {
    try {
        console.log("Id--->", id);
        const response = await instance({
            url: `/api/tickets/${id}`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get ticket API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getAllClientWiseTickets = async (id) => {
    try {
        console.log("Id--->", id);
        const response = await instance({
            url: `/api/fetchClientwiseTickets?client_id=${id}`, // API endpoint for client wise tickets
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get ticket API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getAllTechnicianWiseTicket = async (id) => {
    try {
        console.log("Id--->", id);
        const response = await instance({
            url: `/api/fetchTechnicianwiseTicket?technician_id=${id}`, // API endpoint for technician wise tickets
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get ticket API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getFeedbackByTicketId = async (ticketId) => {
    try {
        const response = await fileInstance({
            url: `/api/feedback/ticket/${ticketId}`,
            method: 'GET',
            responseType: 'blob',
        });

        return response.data; // Return the blob data
    } catch (error) {
        console.error("Error fetching feedback PDF:", error);
        throw error;
    }
};


// update the service date 
export const updateServiceDateForTicket = async (ticketId,data) => {
    try {
        console.log("Id--->", ticketId);
        const response = await instance({
            url: `/api/servicedateupdate/${ticketId}`, // API endpoint for client wise tickets
            method: 'PUT',    // HTTP method (GET) for fetching technician credentials
            data:data,
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get ticket API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

// get ticket types 

export const getAllTicketTypes = async () => {
    try {
        const response = await instance({
            url: `/api/gettickettypes`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get all ticktes API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getAllTicketTypesForFilter = async () => {
    try {
        const response = await instance({
            url: `/api/gettickettypesdashboard`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        console.log("zzzzzzzzzzzzzzzzzzz", response);
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get all ticktes API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const rejectTicketAPI = async (ticketId) => {
    console.log("ticketId--->",ticketId.ticketId);
    try {
        const response = await instance({
            url: `/api/rejectTicket/${ticketId.ticketId}`,
            method: 'POST',
            data: {
                ticket_id: ticketId,
            }
        });

        return response;
    } catch (error) {
        console.log("reject ticket API error--->", error);
        return error;
    }
};
