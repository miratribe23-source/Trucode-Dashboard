import Swal from "sweetalert2";
import instance from "../config/api";
import fileInstance from "../config/fileApi";

export const addIssueAPI = async (formData) => {
    try {

        const response = await fileInstance({
            // url: `/api/issue`, // API endpoint for issues
             url: `/api/flowcharts`,
            method: 'POST',
            data:formData
        });

        console.log("add issue API response--->", response);
        return response;
    } catch (error) {
        console.log("add issue API error--->", error);
        return error;
    }
};

export const editIssueAPI = async (data, id) => {
    try {
        console.log("edit issue API console--->", data, id);

        const response = await instance({
            url: `/api/issue/${id}`, // API endpoint for issue
            method: 'PUT',
            data: data
        });

        console.log("edit issue API response--->", response);
        return response;
    } catch (error) {
        console.log("edit issue API error--->", error);
        return error;
    }
};

export const getAllIssuesAPI = async (term) => {
    try {
        console.log("Request Headers:", instance.defaults.headers);
        let params = {};
        if (term && term.length > 0) {
            params.search = term;
        }
        const response = await instance({
            url: `/api/flowcharts`,
            method: 'GET',
            params: params
        });

        console.log("get all issues API response--->", response);
        return response;
    } catch (error) {
        console.log("get all issues API error--->", error);
        return error;
    }
};

export const getCurrentIssueAPI = async (id) => {
    try {
        const response = await instance({
            url: `/api/issue/${id}`,
            method: 'GET',
        });

        console.log("get current issue API response--->", response);
        return response;
    } catch (error) {
        console.log("get current issue API error--->", error);
        return error;
    }
};
// get all linked steps api
export const getFlowChartName = async (flowchart_id) => {
    console.log("Flowchart Id -->",flowchart_id)
    try {


        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowcharts/${flowchart_id}`,
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });


        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const getFlowChartStepsFromServer = async (flowchart_id) => {
    console.log("Flowchart Id -->",flowchart_id)
    try {


        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowcharts/${flowchart_id}`,
            
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });


        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

// fetch all steps
export const fetchAllSteps = async (flowchartId) => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowchart-steps/${flowchartId}`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const createFlow = async (latestFormData) => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowchart-steps`, // API endpoint for Support
            method: 'POST',    // HTTP method (GET) for fetching Support credentials
            data:latestFormData,
             headers: {
        'Content-Type': 'multipart/form-data',
      },
//             
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const deleteFlowChart = async (stepId) => {
    console.log("delete me",stepId)
    try {


        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowchart-steps/${stepId}`, // API endpoint for Support
            method: 'DELETE',    // HTTP method (GET) for fetching Support credentials
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllFlow = async () => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/flowcharts`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const linkTheSteps = async (payload) => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/step-transitions`, // API endpoint for Support
            method: 'POST',    // HTTP method (GET) for fetching Support credentials
            data:payload
        });

        // Log the API response for debugging

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllStepsForIssue = async (flowchartId) => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/getflowwisetransitions?flowchart_id=${flowchartId}`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });


        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


// this is for the delete the transition
export const deleteTheFlowChartTransition = async (flowchartId) => {
    try {

        // Make a GET request to the get all Support API endpoint with the provided data
        const response = await instance({
            url: `/api/DeleteTransition?flowchart_id=${flowchartId}`, // API endpoint for Support
            method: 'GET',    // HTTP method (GET) for fetching Support credentials
        });


        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add support API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};