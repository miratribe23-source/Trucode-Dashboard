import { data } from "autoprefixer";
import instance from "../config/api";
export const fetchAllChargableData = async (query) => {
    try {
        const params={};
        if(query && query.length > 0){
            params.search=query;
        }
        // Log the data being sent to the API for debugging purposes

        console.log("Request Headers:", instance.defaults.headers);

        // Make a POST request to the call status API endpoint with the provided data
        console.log("Hello bro params from chargable plans-->?",params)
        const response = await instance({
            url: `/api/chargeable-visit-plans`, // API endpoint for Visit Plans status
            method: 'GET',    // HTTP method (GET) for sending call status credentials
            params: params,
        });

        // Log the API response for debugging
        console.log("AMC PLANS ARE HERE", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call status API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};



// create chargable plan 
export const createChargablePlan = async (payload) => {
    try {

        // console.log("Request Headers:", instance.defaults.headers);

        console.log("Post payload", payload)

        // Make a POST request to the call status API endpoint with the provided data
        const response = await instance({
            url: `/api/chargeable-visit-plans`, // API endpoint for Visit Plans status
            method: 'POST',    // HTTP method (GET) for sending call status credentials
            data:payload,
        });

        // Log the API response for debugging
        console.log("AMC PLANS ARE HERE", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call status API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


// Get CurrentChargable Plan Info
export const CurrentChargablePlan = async (planId) => {
    try {



        const response = await instance({
            url: `/api/chargeable-visit-plans/${planId}`, // API endpoint for Visit Plans status
            method: 'GET',    // HTTP method (GET) for sending call status credentials
        });


        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("call status API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const updateCurrentChargablePlan = async (planId,formData) => {
    try {



        const response = await instance({
            url: `/api/chargeable-visit-plans/${planId}`, // API endpoint for Visit Plans status
            method: 'PUT',    // HTTP method (GET) for sending call status credentials
            data:formData,
        });

        return response;
    } catch (error) {
        // Log any error that occurs during the API request

        // Return the error object to handle it in the calling function
        return error;
    }
};