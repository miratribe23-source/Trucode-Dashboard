import instance from "../config/api";
export const getAllPreventiveTickets = async (params) => {
    try {
        const response = await instance({
            url: `/api/preventiveTickets`,
            method: 'GET',
            params:params,
        });
        return response;
    } catch (error) {
        console.log("get current client log API error--->", error);
        return error;
    }
};

export const createPreventiveTicket = async (payload) => {
    try {
        const response = await instance({
            url: `/api/preventiveVisitTicketCreate`,
            method: 'POST',
            data:payload
        });
        return response;
    } catch (error) {
        return error;
    }
};

export const getAllTicketCountForPreventive = async () => {
    try {
        const response = await instance({
            url: `/api/preventiveTicketsStatusCount`,
            method: 'GET',
        }); 
        return response;
    } catch (error) {
        return error;
    }
};