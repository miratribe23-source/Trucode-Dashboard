import Swal from "sweetalert2";
import instance from "../config/api";
import { Controls } from "reactflow";

export const fetchClientData = async (currentPage,searchTerm,customEntry) => {
    try {
        let params = {};

         if (!searchTerm || searchTerm.length === 0) {
                if (currentPage) {
                params.page = currentPage;
                console.log("welcome");
                 }
        }
        if(customEntry) {
            params.custom_entry=customEntry
        }
        
        else {
  params.search = searchTerm;
  
}

        
        const response = await instance({
            url: '/api/clients',
            method: 'GET',
            params: params
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}


export const fetchClientDataForFilterDashboard = async () => {
    try {
        const response = await instance({
            url: '/api/clientsdashboard',
            method: 'GET',
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}

// fetch clietn for filters

export const fetchClientDataForFilter = async () => {
    try {
         
        
        const response = await instance({
            url: '/api/clients',
            method: 'GET',
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}

export const addClient = async (formData) => {
    try {
        const response = await instance({
            url: '/api/client',
            method: 'POST',
            data: formData
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}


export const editClientAPI = async (client, clientId) => {
    try {
        // Log the data being sent to the API for debugging purposes
        // Make a POST request to the edit clients API endpoint with the provided data
        const response = await instance({
            url: `/api/clients/${clientId}`, // API endpoint for clients
            method: 'PUT',    // HTTP method (POST) for sending clients credentials
            data: client       // Payload containing user clients details
        });

        // Log the API response for debugging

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
        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/clientprinterdata?client_id=${client_id}`, // API endpoint for technician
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

