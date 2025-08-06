import Swal from "sweetalert2";
import instance from "../config/api";
import AmcstatusSkeleton from "../component/Amcstatus/Loaders/AmcstatusSkeleton";

export const fetchAMCTableData=async(amcStatus)=>{

    try {
        let params={};
        if(amcStatus){
            params.amc_status=amcStatus;
        }
        const response=await instance({
            url:'/api/amc-status',
            method:'GET',
            params:params,
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}
//  ********************* renew amc here ****************
export const renewAMC=async(data)=>{
    try {
        const response=await instance({
            url:'/api/amc-renews',
            method:'POST',
            data:data,
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}

// fetch current amc plans
export const fetchCurrentAMCPlanInfo=async(id)=>{
    try {
        const response=await instance({
            url:`/api/visit-schedules/clientProduct/${id}`,
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}

// to get all preventive tickets of the client
export const getAllPreventiveTicketsByClientProductIdWise=async(id)=>{
    try {
        const response=await instance({
            url:`/api/visit-schedules/clientProduct/${id}`,
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}
// to get all preventive tickets of the client
export const fetchAllAmcCorrectiveServiceTickets=async()=>{
    try {
        const response=await instance({
            url:`/api/correctiveSeviceTickets`,
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }

}