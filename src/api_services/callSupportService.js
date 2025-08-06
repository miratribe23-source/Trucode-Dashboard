import Swal from "sweetalert2";
import instance from "../config/api";


export const getCallsupportIdAPI = async (user_id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("call support Id API console--->", user_id);
        // const params = {
        //     user_id
        // }
        console.log("Request Headers:", instance.defaults.headers);

        console.log("Params", user_id);
        // Make a POST request to the call support Id API endpoint with the provided data
        const response = await instance({
            url: `/api/getcallsupportId?user_id=${user_id}`, // API endpoint for call support Id
            method: 'GET',    // HTTP method (GET) for sending call support Id credentials
            // params: params         // Payload containing user call support Id details
        });

         
        console.log("call support Id API response--->", response);
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call support Id API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getCallsupportAPI = async (call_support_id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("call support API console--->", call_support_id);

        console.log("Request Headers:", instance.defaults.headers);

        // Make a POST request to the call support API endpoint with the provided data
        const response = await instance({
            url: `/api/call-support/${call_support_id}`, // API endpoint for call support
            method: 'GET',    // HTTP method (GET) for sending call support credentials
        });

        // Log the API response for debugging
        console.log("call support API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};




// 192.168.1.92:8000/api/callSupportclientLog?call_support_id=6

export const getCallStatusAPI = async () => {
    try {
        // Log the data being sent to the API for debugging purposes

        console.log("Request Headers:", instance.defaults.headers);

        // Make a POST request to the call status API endpoint with the provided data
        const response = await instance({
            url: `/api/getCallStatus`, // API endpoint for call status
            method: 'GET',    // HTTP method (GET) for sending call status credentials
        });

        // Log the API response for debugging
        console.log("call status API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call status API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const updateCallSupportAPI = async (body, notification) => {
    try {
        // Log the data being sent to the API for debugging purposes

        console.log("Request Headers:", instance.defaults.headers);

        // Make a POST request to the call status API endpoint with the provided data
        const response = await instance({
            url: `/api/client-log/update-call-support/${notification}`, // API endpoint for call status
            method: 'PUT',    // HTTP method (GET) for sending call status credentials
            data: body
        });

        // Log the API response for debugging
        console.log("call status API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call status API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};