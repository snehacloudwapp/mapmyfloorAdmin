import api from "../Axios"
import { API_ENDPOINTS } from "../Endpoint"

export const getCategory = async (page, limit, search) => {
    try {
        const res = await api.get(API_ENDPOINTS.CATEGORY.ALLCATEGORY, {
            params: {
                page: page,
                limit: limit,
                search: search
            }
        });
        // console.log(res.data.data);
        return res.data;
    } catch (error) {
        throw (error)
    }
}

export const addCategory = async (payload) => {
    try {
        const res = await api.post(API_ENDPOINTS.CATEGORY.ADDCATEGORY, payload)
        return res.data
    } catch (error) {
        throw (error)
    }
}
export const deleteCategory = async (id) => {
    try {
        const res = await api.post(API_ENDPOINTS.CATEGORY.DELETECATEGORY(id))
        return res.data
    } catch (error) {
        throw (error)
    }
}

export const updateCategory = async (id, payload) => {
    try {
        const res = await api.post(API_ENDPOINTS.CATEGORY.UPDATECATEGORY(id), payload)
        return res.data
    } catch (error) {
        throw (error)
    }
}


export const getCategoryDetail = async () => {
    try {
        const res = await api.get()
    } catch (error) {

    }
}