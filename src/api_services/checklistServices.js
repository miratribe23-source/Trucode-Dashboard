import Swal from "sweetalert2";
import instance from "../config/api";

export const createChecklistAPI=async(data)=>{
    try {
        console.log("fetching api is here bro...for amc  table only");
        const response=await instance({
            url:'/api/checklists',
            method:'POST',
            data:data,
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}