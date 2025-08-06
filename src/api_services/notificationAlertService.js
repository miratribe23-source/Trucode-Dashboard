import instance from "../config/api";


export const getAllNotifications = async () => {
    try {
        const response = await instance({
            url: `/api/dashboardAllNotification`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get all my log API error--->", error.message);
        return error;
    }
};
