import instance from "../config/api";

export const getClientLogBySupportIdAPI = async (call_support_id) => {
    try {
        const response = await instance({
            url: `/api/client-log?call_support_id=${call_support_id}`,
            method: 'GET',
        });
        console.log("get all client log by Support API response--->", response);
        return response;
    } catch (error) {
        console.log("get all client log by Support API error--->", error.message);
        return error;
    }
};

export const getMyPickedLogBySupportIdAPI = async (call_support_id) => {
    try {
         if(call_support_id ) {
            console.log(")))))))))))))))))-->",call_support_id)
             const response = await instance({
            url: `/api/client-log?call_support_id=${call_support_id}`,
            method: 'GET',
        });
        console.log("get all client log by Support API response--->", response);
        return response;

         }
       
    } catch (error) {
        console.log("get all client log by Support API error--->", error.message);
        return error;
    }
};





export const getAllClientLogForSupportIdAPI = async () => {
    try {
        const response = await instance({
            url: `/api/allclientlog`,
            method: 'GET',
        });
         
        return response;
    } catch (error) {
        console.log("get all client log by Support API error--->", error.message);
        return error;
    }
};
export const PickSingleClientLogForSupportIdAPI = async (clientLogId,callSupportId) => {
    try {
        const payload={
            call_support_id:callSupportId
        }
        const response = await instance({
      
            url:`/api/client-log/update-call-support/${clientLogId}`,
            method:'PUT',
            data:payload

        });
         
        return response;
    } catch (error) {
        console.log("get all client log by Support API error--->", error.message);
        return error;
    }
};






export const getAllClientLogAPI = async () => {
    try {
        const response = await instance({
            url: `/api/client-log`,
            method: 'GET',
        });
        console.log("get all client log  API response--->", response);
        return response;
    } catch (error) {
        console.log("get all client log API error--->", error.message);
        return error;
    }
};

// with filters 
export const getAllClientLogWithFilterAPI = async ({cleanedFilters}) => {
    try {

        const response = await instance({
            url: `/api/client-log`,
            method: 'GET',
            params: cleanedFilters,  
        });

        return response;
    } catch (error) {
        console.log("get all client log API error--->", error.message);
        return error;
    }
};



export const getMyLogCurrentClientAPI = async (id) => {
    try {
        const response = await instance({
            url: `/api/client-log/${id}`,
            method: 'GET',
        });
        console.log("get ", response);
        return response;
    } catch (error) {
        console.log("get current client log API error--->", error);
        return error;
    }
};

export const getCurrentClientLogAPI = async (callLogId) => {
    try {
        const response = await instance({
            // url: `/api/stepswithimage?client_log_id=${callLogId}&client_id=${clientId}`,
            url:`/api/getclientlogdata?client_log_id=${callLogId}`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get current client log API error--->", error);
        return error;
    }
};

// ******************************************* this is the client Log Status api ***************************************
export const getAllClientLogStatus = async () => {
    try {
        const response = await instance({
            url: `/api/client_log_statuses`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get current client log API error--->", error);
        return error;
    }
};