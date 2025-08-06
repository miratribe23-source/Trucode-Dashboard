import Swal from "sweetalert2";
import instance from "../config/api";
import fileInstance from "../config/fileApi";

export const addProductAPI = async (data) => {
    try {
        console.log("add product API console--->", data);
        console.log("Request Headers:", fileInstance.defaults.headers);

        const response = await fileInstance({
            url: `/api/products`, // API endpoint for products
            method: 'POST',
            data: data
        });

        console.log("add product API response--->", response);
        return response;
    } catch (error) {
        console.log("add product API error--->", error);
        return error;
    }
};

export const editProductAPI = async (data, id) => {
    try {
        console.log("edit product API console--->", data, id);

        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id);

        // Log formData content
        for (let pair of formData.entries()) {
            console.log(`${pair[0]}: ${pair[1]}`);
        }

        const response = await fileInstance({
            url: `/api/product_update`,
            method: 'POST',
            data: formData,
        });

        console.log("edit product API response--->", response);
        return response;
    } catch (error) {
        console.log("edit product API error--->", error);
        return error;
    }
};

export const getAllProductsAPI = async (pageInfo,customEntry,searchTerm) => {
    try {
        // console.log("Request Headers:", instance.defaults.headers);
        let params = {};
        if (pageInfo.currentPage ) {
            params.page = pageInfo.currentPage;
            
        }
        if(customEntry) {
            params.custom_entry=customEntry
        }
        if(searchTerm){
            params.search=searchTerm
        }
        const response = await instance({
            url: `/api/products`,
            method: 'GET',
            params: params
        });

        console.log("get all products API response--->", response);
        return response;
    } catch (error) {
        console.log("get all products API error--->", error);
        return error;
    }
};

export const getCurrentProductAPI = async (id) => {
    try {
        const response = await instance({
            url: `/api/products/${id}`,
            method: 'GET',
        });

        console.log("get current product API response--->", response);
        return response;
    } catch (error) {
        console.log("get current product API error--->", error);
        return error;
    }
};


export const getClientWiseProducts = async (client_id) => {
    // console.log("Fetching the client wise data so client is", client_id);

    try {
        const response = await instance({
            // url:`/api/getclientwiseprinters/${client_id}`,
            url: `/api/getclientwiseprinters?client_id=${client_id}`,
            method: 'GET',
        });

        return response;
    } catch (error) {
        console.log("get current product API error--->", error.message);
        return error;
    }
};


export const getProductAMCStatus = async (client_product_id) => {
    try {
        const response = await instance({
            // url:`/api/getclientwiseprinters/${client_id}`,
            url: `/api/fetchProductAMCStatus?client_product_id=${client_product_id}`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get current product API error--->", error.message);
        return error;
    }
}

export const getClientPrinterData = async (client_id) => {
    try {
        const response = await instance({
            // url:`/api/getclientwiseprinters/${client_id}`,
            url: `/api/clientprinterdata?client_id=${client_id}`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get current product API error--->", error.message);
        return error;
    }
}


// get all printers for dropdDown 

export const getAllProductsAPIForDropdown = async () => {
    try {
        
        const response = await instance({
            url: `/api/products`,
            method: 'GET',
        });

         
        return response;
    } catch (error) {
        console.log("get all products API error--->", error);
        return error;
    }
};
