import instance from "../config/api";


export const getClientsAllBranches = async (client_id) => {
    try {
        const response = await instance({
            url: `/api/getclientbranches/?client_id=${client_id}`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log("get all client branches response--->", response);
        return response;
    } catch (error) {
        console.log("get all client branches error--->", error.message);
        return error;
    }
};

export const getPriorities = async () => {
    try {
        const response = await instance({
            url: `/api/priorities`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response;
    } catch (error) {
        console.log("get priorities error--->", error.message);
        return error;
    }
};

export const getTicketStatuses = async () => {
    try {
        const response = await instance({
            url: `/api/ticket-statuses`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response;
    } catch (error) {
        console.log("get ticket statuses error--->", error.message);
        return error;
    }
};

export const getClientNames = async () => {
    try {
        console.log("Fetching clients bro")
        const response = await instance({
            url: `/api/clientname`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        console.log("Hello all clients---?",response)
        return response;
    } catch (error) {
        console.log("get client names error--->", error.message);
        return error;
    }
};

export const getTechnicians = async () => {
    try {
        const response = await instance({
            url: `/api/technicians`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        console.log("clientdfgdfg",response);
        return response;
    } catch (error) {
        console.log("get technicians error--->", error.message);
        return error;
    }
};

export const getServiceTypes = async () => {
    try {
        const response = await instance({
            url: `/api/service-types`,
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        return response;
    } catch (error) {
        console.log("get service types error--->", error.message);
        return error;
    }
};
