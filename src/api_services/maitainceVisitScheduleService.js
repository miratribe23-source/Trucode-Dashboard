import instance from "../config/api";

export const createPreventiveSchedule = async (data) => {
    try {
        // let params = {};
        console.log("final watch ",data)

    
        const response = await instance({
            url: '/api/maintenance-visit-schedule',
            method: 'POST',
            data: data,
            headers: {
                'Content-Type': 'application/json',  // <-- Very important
              },
              body: JSON.stringify(data),
        })
        // console.log("here is response", response);
        return response;

    } catch (error) {
        console.log("this is the error ", error.message);
        return error;

    }

}