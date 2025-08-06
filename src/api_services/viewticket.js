import instance from "../config/api";

export const getviewTickets = async (id) => {
    try {

        const response = await instance({
            url: `/api/getticketwithimg?ticket_id=${id}`,
            method: 'GET',    // HTTP method (GET) for fetching technician credentials
        });
console.log("view",response)
        return response;
    } catch (error) {
        // Log any error that occurs during the API request
        console.log("get all ticktes API error--->", error);

        // Return the error object to handle it in the calling function
        return error;
    }
};
