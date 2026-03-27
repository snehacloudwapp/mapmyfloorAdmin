import api from "../Axios";
import { API_ENDPOINTS } from "../Endpoint";

export const allfacilities = async (page, limit, search) => {
    try {
        const res = await api.get(API_ENDPOINTS.FACILITIES.ALLFACILITIES, {
            params: {
                page: page,
                limit: limit,
                search: search
            }
        });
        // console.log(res.data.data);
        return res.data
    } catch (error) {
        throw (error)
    }
}

export const addfacilities = async (payload) => {
    try {
        const res = await api.post(API_ENDPOINTS.FACILITIES.ADDFACILITIES, payload);
        // console.log(res.data.data);
        return res.data.data
    } catch (error) {
        throw (error)
    }
}

export const updatefacilities = async (id, payload) => {
    try {
        const res = await api.post(API_ENDPOINTS.FACILITIES.EDITFACILITIES(id), payload)
        return res.data
    } catch (error) {
        throw (error)
    }
}



export const deletefacilities = async (id) => {
    try {
        const res = await api.post(API_ENDPOINTS.FACILITIES.DELETEFACILITIES(id));
        // console.log(res.data.data);
        return res.data.data
    } catch (error) {
        throw (error)
    }
}