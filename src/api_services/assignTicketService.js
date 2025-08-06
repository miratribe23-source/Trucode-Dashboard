// 

import instance from "../config/api";

export const postPriorityDataAPI = async (data) => {
    try {
        console.log("fetching api is here bro...for amc  table only");
        const response = await instance({
            url: '/api/assign-tickets',
            method: 'POST',
            data: data
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}




