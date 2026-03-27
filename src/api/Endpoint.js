export const API_ENDPOINTS = {
    DashboardMetrics: {
        DASHBORD: "admin/home/dashboard-stats"
    },
    USERS: {
        ALLUSERS: "admin/home/get-users",
        VIEWUSER: (id) => `admin/home/view-user/${id}`,
        UPDATESTATUS: (id) => `admin/home/toggleUserStatus/${id}`,
        DELETEUSERPROPERTY: (id) => `admin/home/delete-property/${id}`

    },
    PROPERTY: {
        ALLPROPERTY: "admin/home/all-properties",
        UPDATEPROPERTYSTATUS: (id) => `admin/home/update-property-status/${id}`,
        VIEWPROPERTYDETAILS: (id) => `admin/home/view-property/${id}`
    },
    FACILITIES: {
        ALLFACILITIES: "admin/home/get-property-facilities",
        ADDFACILITIES: "admin/home/add-property-facilities",
        DELETEFACILITIES: (id) => `admin/home/delete-property-facility/${id}`,
        EDITFACILITIES: (id) => `admin/home/update-property-facility/${id}`
    },
    CATEGORY: {
        ALLCATEGORY: "admin/home/get-category",
        ADDCATEGORY: "admin/home/add-category",
        DELETECATEGORY: (id) => `admin/home/delete-category/${id}`,
        UPDATECATEGORY: (id) => `admin/home/update-category/${id}`
    }


}