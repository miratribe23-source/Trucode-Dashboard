import Swal from "sweetalert2";
import instance from "../config/api";

export const fetchMaintenanceData = async (query) => {
    try {
        let params = {};
       if (query && query.length > 0){
            params.search=query
        }
        console.log("hello bro maintaince service params-->",params)
        const response = await instance({
            url: '/api/maintenance-plans',
            method: 'GET',
            params: params
        })
        // console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}
export const fetchAllPlanList = async (query) => {
    try {
        let params = {};
       if (query && query.length > 0){
            params.search=query
        }
        console.log("hello bro maintaince service params-->",params)
        const response = await instance({
            url: '/api/allplans',
            method: 'GET',
            params: params
        })
        // console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}


export const fetchMaintenanceViewDataById = async (id) => {
    try {
        const response = await instance({
            url: `/api/maintenance-plans/${id}`,
            method: 'GET'
        });
        console.log("Response by ID:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching by ID:", error.message);
        return null;
    }
};


// maintenance-plan-types
export const fetchMaintenanceType = async (id) => {
    try {
        const response = await instance({
            url: `/api/maintenance-plan-types`,
            method: 'GET'
        });
        console.log("Response by ID:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching by ID:", error.message);
        return null;
    }
};

export const addClient = async (data) => {
    try {
        const response = await instance({
            url: '/api/client',
            method: 'POST',
            data: data
        })
        console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}

export const addMaintainace = async (data) => {
    try {
        const response = await instance({
            url: '/api/maintenance-plans',
            method: 'POST',
            data: data
        })
        console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}


export const addMaintainaceedit = async (data,id) => {
    try {
        console.log("Data without total amount", data);
        const response = await instance({
            url: `/api/maintenance-plans/${id}`,
            method: 'PUT',
            data: data
        })
        console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}

export const editClientAPI = async (data, id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("edit clients data to edit console--->", data);

        // Make a POST request to the edit clients API endpoint with the provided data
        const response = await instance({
            url: `/api/clients/${id}`, // API endpoint for clients
            method: 'PUT',    // HTTP method (POST) for sending clients credentials
            data: data         // Payload containing user clients details
        });

        // Log the API response for debugging
        console.log("edit clients API 88888888 response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("Edit clients API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};



export const getCurrentClientAPI = async (id) => {
    try {

        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/clients/${id}`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging
        // console.log("get current technician API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add current API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};



export const getClientDetailsAPI = async (client_id) => {
    try {
        console.log("Hitting", client_id);
        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/clientprinterdata?client_id=${client_id}`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging
        console.log("get current client API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add current API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllTicketByClientProductId = async (clientProductId) => {
    try {
        console.log("client_product_id", clientProductId);
        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/fetchProductwiseTickets?client_product_id=${clientProductId}`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging
        console.log("get current fetchProductwiseTickets API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add current API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};
