import instance from "../config/api";
import fileInstance from "../config/fileApi";


export const getAllVideosAPI = async (query) => {
    try {
         let params = {};
        if (query && query.length > 0) {
            params.search = query;
        }
        console.log("search  -->",params);
        const response = await instance({
            url: "api/videos",
            method: "GET",
            params:params,
        })
        return response;
    } catch (error) {
        console.error("Error fetching services:", error);
    }
}

export const createVideoAPI = async (data) => {
    try {
        console.log("Data--->", data);
        const response = await fileInstance({
            url: "api/videos",
            method: "POST",
            data: data
        })
        console.log("Video--->", response.data)
        return response;
    } catch (error) {
        console.error("Error fetching services:", error);

    }
}

export const getCurrentVideosAPI = async (video_id) => {
    try {
        const response = await instance({
            url: `api/videos/getvideo?video_id=${video_id}`,
            method: "GET",
        })
        // console.log("service",response.data)
        return response;
    } catch (error) {
        console.error("Error fetching services:", error);

    }
}

export const editVideoAPI = async (data,id) => {
    try {
        console.log("Data meri jaajnnnn--->", data);
        const response = await fileInstance({
            url: `/api/videos/${id}`,
            method: "PUT",
            data: data,
            headers: {
                "Content-Type": "application/json"
            }
        })
        return response;
    } catch (error) {
        console.error("Error fetching services:", error);

    }


}

export const deleteVideoAPI = async (id) => {


    console.log("Deleted Id ------------->",id)

    try {
        const response = await instance({
            url: `/api/videos/${id}`,
            method: "DELETE",
        })
        return response;
    } catch (error) {
        console.error("Error fetching services:", error);
    }
}
