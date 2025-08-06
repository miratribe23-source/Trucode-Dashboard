import instance from "../config/api";


export const postCallLogAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("call log API console--->", data);
        
        console.log("Request Headers:", instance.defaults.headers);

        // Make a POST request to the call log API endpoint with the provided data
        const response = await instance({
            url: `/api/client-log-calls`, // API endpoint for call log
            method: 'POST',    // HTTP method (GET) for sending call log credentials
            data: data         // Payload containing user call log details
        });

        // Log the API response for debugging
        console.log("call log API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call log API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

