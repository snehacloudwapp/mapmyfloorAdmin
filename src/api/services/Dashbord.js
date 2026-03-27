import api from "../Axios";
import { API_ENDPOINTS } from "../Endpoint";


export const getDashbord = async () => {
    try {
        const res = await api.get(API_ENDPOINTS.DashboardMetrics.DASHBORD);
        return res.data.data
    } catch (error) {
        throw (error)
    }
}

