import Swal from "sweetalert2";
import instance from "../config/api";

export const fetchAMCDataClientProductWise=async(client_product_id)=>{
    try {
        const response=await instance({
            url:`/api/fetchProductAMCStatus?client_product_id=${client_product_id}`,
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}

export const fetchBillHistoryClientProductWise=async(clientProductId)=>{
    try {
        const response=await instance({
            url:`/api/printerwisebills?client_product_id=${clientProductId}`,
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}