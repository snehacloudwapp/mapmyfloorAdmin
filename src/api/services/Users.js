import api from "../Axios";
import { API_ENDPOINTS } from "../Endpoint";


export const getAllUsers = async (page, limit, search) => {
    try {
        const res = await api.get(API_ENDPOINTS.USERS.ALLUSERS, {
            params: {
                page: page,
                limit: limit,
                search: search
            }
        });
        // console.log(res.total);
        // console.log(res.data.length);
        return res.data;
    } catch (error) {
        throw (error)
    }
}


export const viewUserDetail = async (id) => {
    try {
        const res = await api.get(API_ENDPOINTS.USERS.VIEWUSER(id));
        return res.data
    } catch (error) {
        throw (error);
    }
}

export const updateUserStatus = async (id, payload) => {

    try {
        const res = await api.post(API_ENDPOINTS.USERS.UPDATESTATUS(id), payload);
        return res.data;
    } catch (error) {
        console.log(error);
        throw (error);
    }

}


export const deleteUserProperty = async (id) => {

    try {
        const res = await api.post(API_ENDPOINTS.USERS.DELETEUSERPROPERTY(id));
        return res.data
    } catch (error) {
        console.log(error);
        throw (error)


    }
}


