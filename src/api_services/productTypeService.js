import instance from "../config/api";


export const getProductTypeAPI = async () => {
    try {
        console.log("Request Headers:", instance.defaults.headers);

        const response = await instance({
            url: `/api/product-types`,
            method: 'GET',
        });

        console.log("get all products API response--->", response);
        return response;
    } catch (error) {
        console.log("get all products API error--->", error);
        return error;
    }
};
