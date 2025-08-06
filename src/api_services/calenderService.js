import instance from "../config/api";

export const fetchCalenderCount=async(params)=>{
    console.log("this is calender params",params)
    try {
        console.log("get all branches api running...")
        const response=await instance({
            url:`/api/calender/by_date`,
            method: 'GET',
            params:params,
        })
        return response;
        
    } catch (error) {
        console.log(error)
        
    }

}