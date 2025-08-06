import Swal from "sweetalert2";
import instance from "../config/api";


export const loginAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes

        // Make a POST request to the login API endpoint with the provided data
        const response = await instance({
            url: `/api/login`, // API endpoint for login
            method: 'POST',    // HTTP method (POST) for sending login credentials
            data: data         // Payload containing user login details
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("login API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const updateUserAPI = async (data, id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("login API console--->", data);

        // Make a POST request to the login API endpoint with the provided data
        const response = await instance({
            url: `api/user/update/${id}`, // API endpoint for login
            method: 'PUT',    // HTTP method (POST) for sending login credentials
            data: data         // Payload containing user login details
        });

        // Log the API response for debugging
        console.log("login API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("login API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};
