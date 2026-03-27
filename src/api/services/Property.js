import api from "../Axios";
import { API_ENDPOINTS } from "../Endpoint";

export const getProperties = async (type, page, limit, search) => {
    try {
        const res = await api.get(API_ENDPOINTS.PROPERTY.ALLPROPERTY, {
            params: {
                type,
                page,
                limit,
                search
            }
        });
        // console.log(res.data.data);

        return res.data;
    } catch (error) {
        throw (error)
    }
}


export const updatepropertystatus = async (id, payload) => {
    try {
        const res = await api.post(API_ENDPOINTS.PROPERTY.UPDATEPROPERTYSTATUS(id), payload)
        console.log(res.data.data);

        return res.data.data;
    } catch (error) {
        throw (error)
    }
}

export const viewPropertyDetail = async (id) => {
    try {
        console.log(id);
        const res = await api.get(API_ENDPOINTS.PROPERTY.VIEWPROPERTYDETAILS(id));
        console.log(res.data)
        return res.data
    } catch (error) {
        throw (error);
    }
}