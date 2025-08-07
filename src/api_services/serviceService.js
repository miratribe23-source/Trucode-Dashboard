// import instance from "../config/api";

import instance from "../config/api";

export const addservicetypeAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("add service type API console--->", data);

        // Make a POST request to the add service type API endpoint with the provided data
        const response = await instance({
            url: `/api/service-type`, // API endpoint for service type
            method: 'POST',    // HTTP method (POST) for sending service type credentials
            data: data         // Payload containing user service type details
        });

        // Log the API response for debugging
        console.log("add service type API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add service type API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const addsubserviceAPI = async (data) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("add service type API console--->", data);

        // Make a POST request to the add service type API endpoint with the provided data
        const response = await instance({
            url: `/api/sub-service`, // API endpoint for service type
            method: 'POST',    // HTTP method (POST) for sending service type credentials
            data: data         // Payload containing user service type details
        });

        // Log the API response for debugging
        console.log("add service type API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add service type API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const getAllServices=async(pageInfo,customEntry,searchTerm)=>{
    
try {
    let params={};
    if(pageInfo.currentPage){
        params.page=pageInfo.currentPage;
    }
    if(customEntry){
        params.custom_entry=customEntry;
    }
    if(searchTerm){
        params.search=searchTerm
    }
     
        //  console.log("Request service Headers:", instance.defaults.headers);

const response=await instance
({
    url:"api/service-types", 
    method: "GET",
    params: params
})
// console.log("service",response.data)
return response;
} catch (error) {
    console.error("Error fetching services:", error); 

}
    
}

// get all services for dropdown
export const getAllServicesForDropDown=async()=>{
    
try {
const response=await instance
({
    url:"api/service-types", 
    method: "GET",
})
return response;
} catch (error) {
    console.error("Error fetching services:", error); 

}
    
}


export const deleteServiceAPI = async (id) => {

   

    try {
        // Log the data being sent to the API for debugging purposes
        console.log("edit service API console--->", id);

        // Make a POST request to the edit service API endpoint with the provided data
        const response = await instance({
            url: `/api/service-type/${id}`, // Corrected API endpoint
            method: 'DELETE',       
        });

        // Log the API response for debugging
        console.log("edit service API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add service API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};


export const editserviceAPI = async (data, id) => {
    try {
        // Log the data being sent to the API for debugging purposes
        console.log("edit service API console--->", data, id);

        // Make a POST request to the edit service API endpoint with the provided data
        const response = await instance({
            url: `/api/service-type/${id}/update`, // Corrected API endpoint
            method: 'PUT',    // HTTP method (POST) for sending service credentials
            data: data         // Payload containing user service details
        });

        // Log the API response for debugging
        console.log("edit service API response--->", response);

        // Return the API response to the caller function
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("add service API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};

export const viewServiceAPI = async (id) => {
    try {
      const response = await instance({
        url: `/api/service-type/${id}/sub-services`, // API endpoint to fetch service details
        method: "GET",
      });
  
      // Log response for debugging
      console.log("view service API response--->", response.data);
  
      return response.data; // Return data
    } catch (error) {
      console.error("View service API error--->", error);
      return null;
    }
  };


