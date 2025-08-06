import Swal from "sweetalert2";
import instance from "../config/api";

export const addDepartmentAPI = async (data) => {
    try {
        console.log("add department API console--->", data);
        const response = await instance({
            url: `/api/departments`,
            method: 'POST',
            data: data
        });
        console.log("add department API response--->", response);
        return response;
    } catch (error) {
        console.log("add department API error--->", error);
        return error;
    }
};

export const editDepartmentAPI = async (data, id) => {
    try {
        console.log("edit department API console--->", data);
        const response = await instance({
            url: `/api/departments/${id}`,
            method: 'PUT',
            data: data
        });
        console.log("edit department API response--->", response);
        return response;
    } catch (error) {
        console.log("edit department API error--->", error);
        return error;
    }
};

export const getAllDepartmentsAPI = async () => {
    try {
        const response = await instance({
            url: `/api/departments`,
            method: 'GET',
        });
        // console.log("get all departments API response--->", response);
        return response;
    } catch (error) {
        console.log("get all departments API error--->", error);
        return error;
    }
};


export const getClientWiseBranchesAndDepartments = async (client_id) => {
    try {
        const response = await instance({
            url: `/api/clients/${client_id}`,
            method: 'GET',
        });
        return response;
    } catch (error) {
        console.log("get all departments API error--->", error);
        return error;
    }
};




export const getCurrentDepartmentAPI = async (id) => {
    try {
        const response = await instance({
            url: `/api/departments/${id}`,
            method: 'GET',
        });
        console.log("get current department API response--->", response);
        return response;
    } catch (error) {
        console.log("get current department API error--->", error);
        return error;
    }
};

export const getClientBranchesAPI = async (id) => {
    try {
        const response = await instance({
            url: `/api/getclientbranches?client_id=${id}`,
            method: 'GET',
        });
        console.log("get client branches  API response--->", response);
        return response;
    } catch (error) {
        console.log("get current department API error--->", error.message);
        return error;
    }
};

// this is for to get branches wise departments 
export const getBranchWiseDepartments = async (branch_id) => {
    console.log("hello branch id ",branch_id)
    try {
        const response = await instance({
            // url: `/api/getclientbranches?client_id=${id}`,
            // url:`/api/getclientbranches?branch_id=${branch_id}`,
            url:`/api/getbranchwisedepartment?branch_id=${branch_id}`,
            method: 'GET',
        });
        console.log("get client Departments   API response--->", response.data);
        return response;
    } catch (error) {
        console.log("get current department API error--->", error.message);
        return error;
    }
};
// this is for get department wise products 
export const getDepartmentwiseProducts = async (department_id) => {
    console.log("hello Department ID ",department_id)
    try {
        const response = await instance({
           
            url:`/api/getdepartmentwiseproduct?department_id=${department_id}`,
            method: 'GET',
        });
        console.log("get client Departments   API response--->", response.data);
        return response;
    } catch (error) {
        console.log("get current department API error--->", error.message);
        return error;
    }
};

// this is for the add product 

 
export const addProduct = async (data) => {
    console.log("hello ProductInfo ", data);
    try {
        const response = await instance({
            url: '/api/clients-products', // Adjust the URL if needed
            method: 'POST',
            data,  // Keep data here
        });
        console.log("get client Departments API response--->", response.data);
        return response;  // Return response.data instead of entire response
    } catch (error) {

        console.error("API Error:", error.response?.data?.message || "Unknown error");
        return {
            success: false,
            message: error.response?.data?.message || "Something went wrong",
        };
       
    }
};

