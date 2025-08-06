import Swal from "sweetalert2";
import instance from "../config/api";


export const  postAssignPrinter = async (data) => {
    try {
        const response = await instance({
            url: '/api/assign-issue',
            method: 'POST',
            data: data
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}


export const  getAssignPrinter = async (id) => {
    try {
        const response = await instance({
            url: `/api/clients-products/${id}`,
            method: "GET",
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}




export const  UpdateAssignPrinter = async (client_product_id,data) => {
    try {

        console.log("UPDATE cLIENT PRODUCT ID ",client_product_id);
        const response = await instance({
            url: `/api/clients-products/${client_product_id}`,
            method: "PUT",
            data:data
        })
        return response;

    } catch (error) {
        console.log("this is the error ", error);
        return error;

    }

}
