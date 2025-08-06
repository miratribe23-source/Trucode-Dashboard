import Swal from "sweetalert2";
import instance from "../config/api";
import { Controls } from "reactflow";


export const addTechnicianAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("add technician API console--->", data);

        // Make a POST request to the add technician API endpoint with the provided data
        const response = await instance({
            url: `/api/technicians`, // API endpoint for technician
            method: 'POST',    // HTTP method (POST) for sending technician credentials
            data: data         // Payload containing user technician details
        });

        // Log the API response for debugging
        console.log("add technician API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add technician API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const editTechnicianAPI = async (data, id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("edit technician API console--->", data);

        // Make a POST request to the edit technician API endpoint with the provided data
        const response = await instance({
            url: `/api/technicians/${id}`, // API endpoint for technician
            method: 'PUT',    // HTTP method (POST) for sending technician credentials
            data: data         // Payload containing user technician details
        });

        // Log the API response for debugging
        console.log("edit technician API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add technician API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getAllTechnicianAPI = async (customEntry,pageInfo,searchTerm) => {
    try {
        console.log("DDDDDD",pageInfo)
        let params={};
        if(customEntry ) {
            params.custom_entry=customEntry;
        }
        if(searchTerm && searchTerm.length > 0) {
            params.search=searchTerm
        }
        if(pageInfo.currentPage){
            params.page=pageInfo.currentPage;
        }

       
        const response = await instance({
            url: `/api/technicians`, // API endpoint for technician
            // url:`/api/getAreaCodeWiseTechnician`,
            method: 'GET',    // HTTP method (GET) for fetching technician credentials           
            params: params
        });
        console.log(")))))))))))))))",response)
        return response;
    } catch (error) {
        console.log("get all technician API error--->", error);

        return error;
    }
};

export const getCurrentTechnicianAPI = async (id) => {
    try {

        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/technicians/${id}`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging
        console.log("get current technician API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add technician API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getPinCodeListAPI = async () => {
    try {

        // Make a GET request to the get current technician API endpoint with the provided data
        const response = await instance({
            url: `/api/getallpincode`, // API endpoint for technician
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });

        // Log the API response for debugging
        console.log("get current technician API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add technician API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllTechniciansAndAssignAPI = async (params) => {
    try {
        

       
        const response = await instance({
            url: `/api/technicians`, // API endpoint for technician
            // url:`/api/getAreaCodeWiseTechnician`,
            method: 'GET',    // HTTP method (GET) for fetching technician credentials           
            params: params
        });
        return response;
    } catch (error) {
        console.log("get all technician API error--->", error);

        return error;
    }
};

export const getAllTechniciansNewAPI = async (filter) => {
    try {
        console.log("eeeeeeeeeeeeeeeeeeee",filter)
        

       
        const response = await instance({
            url: `/api/technicianwithserviceCount`, // API endpoint for technician
            method: 'GET',               
            params: filter
        });
        return response;
    } catch (error) {
        console.log("get all technician API error--->", error);

        return error;
    }
};