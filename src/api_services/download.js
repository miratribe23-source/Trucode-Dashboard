import instance from "../config/api";
export const downloadServiceReport = async (ticket_id) => {
    try {
        console.log("jaydeep ticket id",ticket_id);
        const response = await instance({
            url: `/api/download-ticket-pdf?ticket_id=${ticket_id}`,
            method: 'GET',
             responseType: 'blob', // ⬅️ IMPORTANT
        });
        return response;
    } catch (error) {
        console.log("get all departments API error--->", error);
        return error;
    }
};
