
import instance from "../config/api";

export const fetchPreInstallChcklistAPI=async()=>{
    try {
        console.log("fetching api is here bro...for amc  table only");
        const response=await instance({
            // url:'/api/preinstallcheck',
            url:"/api/preinstallcheck",
            method:'GET',
        })
        return response;
        
    } catch (error) {
        console.log("this is the error ",error.message);
        return error;
        
    }
}


// export const fetchAMCTableData=async(data)=>{
//     try {
//         console.log("fetching api is here bro...for amc  table only");
//         const response=await instance({
//             url:'/api/amc-status',
//             method:'GET',
//         })
//         return response;
        
//     } catch (error) {
//         console.log("this is the error ",error.message);
//         return error;
        
//     }

// }