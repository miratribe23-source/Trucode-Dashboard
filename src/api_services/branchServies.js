import Swal from "sweetalert2";
import instance from "../config/api";

export const createBranches = async (data) => {

    try {
        const response = await instance({
            url: `/api/branches`,
            method: 'POST',
            data: data,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log("get all client log API response--->", response);
        return response;
    } catch (error) {
        console.log("get all client log API error--->", error.message);
        return error;
    }
};

export const getClientsAllBranches = async (client_id) => {
    try {
        const response = await instance({
            url: `/api/getclientbranches/?client_id=${client_id}`,
            method: 'GET',
            // data: data,
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log("get all client log API response--->", response);
        return response;
    } catch (error) {
        console.log("get all client log API error--->", error.message);
        return error;
    }
};

export const getClientBranchList=async(client_id)=>{
    try {
        console.log("get all branches api running...")
        const response=await instance({
            url:`/api/getclientbranches/?client_id=${client_id}`,
            method: 'GET',
        })
        return response;
        
    } catch (error) {
        console.log(error)
        
    }

}


export const getSingleBranchAPI = async (branch_id) => {
    
    try {
        const response = await instance({
            url: `/api/branches/${branch_id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // console.log("get all client log API response--->", response);
        return response;
    } catch (error) {
        // console.log("get all client log API error--->", error.message);
        return error;
    }
};

// edit signel branch api
export const editSingleBranchAPI = async (branch_id,data) => {
    
    try {
        const response = await instance({
            url: `/api/branches/${branch_id}`,
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            data:data
        });
        // console.log("get all client log API response--->", response);
        return response;
    } catch (error) {
        // console.log("get all client log API error--->", error.message);
        return error;
    }
};