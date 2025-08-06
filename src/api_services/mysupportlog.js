import instance from "../config/api";


export const getAllmyLogAPIadmin = async () => {
    try {
        const response = await instance({
            url: `/api/client-log-calls`,
            method: 'GET',
        });
        console.log("get all my log  API response--->", response);
        return response;
    } catch (error) {
        console.log("get all my log API error--->", error.message);
        return error;
    }
};




export const getAllmyLogAPIsupport = async (call_support_id) => {
    try {
        const response = await instance({
            url: `/api/client-log-calls/call_support_wise?call_support_id=${call_support_id}`,
            method: 'GET',
        });

        if (response?.status === 200 || response?.status === 201) {
            console.log("get all my log API response --->", response.data);
            return response.data; // Return only data
        } else {
            console.error("Unexpected API response:", response);
            return { error: "Unexpected response from API" };
        }
    } catch (error) {
        console.error("get all my log API error --->", error.response?.data || error.message);
        return { error: error.response?.data || error.message };
    }
};
