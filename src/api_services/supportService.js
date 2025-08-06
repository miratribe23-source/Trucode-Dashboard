import Swal from "sweetalert2";
import instance from "../config/api";


export const addSupportAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("add support API console--->", data);

        // Make a POST request to the add support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support/store`, // API endpoint for support
            method: 'POST',    // HTTP method (POST) for sending support credentials
            data: data         // Payload containing user support details
        });

        // Log the API response for debugging
        console.log("add support API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const editSupportAPI = async (data, id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("edit support API console--->", data);

        // Make a POST request to the edit support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support/update/${id}`, // API endpoint for support
            method: 'PUT',    // HTTP method (POST) for sending support credentials
            data: data         // Payload containing user support details
        });

        // Log the API response for debugging
        console.log("edit support API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getAllSupportAPI = async (customEntry,pageInfo,searchTerm) => {
    try {
        // console.log("Request 7987987987:", customEntry);
        //         console.log("______________:", pageInfo);

        const params={};
        if(customEntry){
            params.custom_entry = customEntry;

        }
        if(searchTerm){
            params.search=searchTerm;
        }
        if(pageInfo.currentPage){
            params.page=pageInfo.currentPage;
        }
        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
            params: params
        });

        // Log the API response for debugging
        // console.log("get all support API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getCurrentSupportAPI = async (id) => {
    try {

        // Make a GET request to the get current Support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support/${id}`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });

        // Log the API response for debugging
        console.log("get current support API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};



export const getAllSupportForFilterAPI = async () => {
    try {
       
        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });

       
        return response;
    } catch (error) {
        console.log("add support API error--->", error);

        return error;
    }
};
