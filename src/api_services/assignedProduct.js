// api/clients-products/${id}

import instance from "../config/api";



export const viewCurrentProduct = async (id) => {
    try {
        const response = await instance({
            url: `/api/clients-products/${id}`,  
            method: "GET",
        });
        return response.data;  
    } catch (error) {
        console.log("get current department API error--->", error.response?.data || error.message);
        return { error: error.response?.data || error.message }; 
    }
};


export const getDepartmentProductAPI = async (id,currentPage) => {
    const params={};
    if(currentPage){
        params.page=currentPage;
    }
    try {
        const response = await instance({
            url: `/api/getdepartmentwiseproduct?department_id=${id}`,
            method: 'GET',
            params: params,
        });
        return response;
    } catch (error) {
        console.log("get current department API error--->", error.message);
        return error;
    }
};
