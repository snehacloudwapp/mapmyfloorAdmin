import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { deleteUserProperty, viewUserDetail } from "../../api/services/Users";
import { MdDeleteOutline } from "react-icons/md";
import Button from "../../components/ui/button/Button";
import { all } from "axios";
import { toast } from "react-toastify";


export default function ViewUser() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [userDetail, setUserDetail] = useState({});
    const [selectedProperty, setSelectedProperty] = useState(null); // For modal
    const [deleteProperty, setDeleteProperty] = useState(null);

    const IMAGE_BASE = import.meta.env.VITE_API_BASE_URL_FOR_IMAGES;

    useEffect(() => {
        fetchUserDetails();
    }, []);

    const fetchUserDetails = async () => {
        try {
            const res = await viewUserDetail(id);
            setUserDetail(res.data);
        } catch (error) {
            console.log(error);
        }
    };
    const removeProperty = async (id) => {
        try {
            const res = await deleteUserProperty(id);
            await fetchUserDetails()
          toast.success("Property deleted successfully");
        } catch (error) {
            console.log(error);

          toast.error("Property not deleted");
        }

    }

    return (
        <>
            <PageBreadcrumb pageTitle="User Detail" />

            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-6 lg:p-4 w-full mx-auto max-w-[calc(100vw-var(--sidebar-space))]">

                {/* USER DETAILS */}
                <Section title="User Details">
                    <Grid>
                        <Item
                            label="Profile Image"
                            value={
                                userDetail.profile_image && (
                                    <img
                                        src={`${IMAGE_BASE}${userDetail.profile_image}`}
                                        alt="userImg"
                                        className="w-16 h-16 object-cover rounded border"
                                    />
                                )
                            }
                        />
                        <Item label="First Name" value={userDetail.first_name} />
                        <Item label="Last Name" value={userDetail.last_name} />
                        <Item label="Email" value={userDetail.email} />
                        <Item label="Phone" value={userDetail.phone} />
                        <Item label="Active" value={userDetail.is_active ? "Active" : "Blocked"} />
                        <Item label="Verified" value={userDetail.is_verified ? "Verified" : "Not Verified"} />
                        <Item label="Total Properties" value={userDetail.total_properties} />
                    </Grid>
                </Section>

                {/* PROPERTIES */}
                <Section title="Properties">
                    <div className="flex flex-wrap gap-4">
                        {userDetail.properties?.map((property) => (
                            <div
                                key={property.id}
                                onClick={() => setSelectedProperty(property)}
                                className="cursor-pointer p-4 border border-gray-300 rounded-lg hover:bg-gray-100 w-full sm:w-[48%] md:w-[32%] lg:w-[18%]"
                            >
                                {/* IMAGE */}
                                {property.images?.[0] && (
                                    <img
                                        src={`${IMAGE_BASE}${property.images[0].image}`}
                                        alt={property.title}
                                        className="w-50 h-20 object-cover rounded mb-2"
                                    />
                                )}
                                <div className="flex justify-between">
                                    <div className="div">
                                        <p className="text-sm font-medium text-gray-800">{property.title}</p>
                                        <p className="text-xs text-gray-500">{property.property_type}</p>
                                    </div>

                                    <Button
                                        size="sm"
                                        variant="view"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setDeleteProperty(property);
                                        }}
                                        startIcon={<MdDeleteOutline size={18} />}
                                    />
                                </div>

                            </div>
                        ))}
                    </div>
                </Section>

                {/* BACK BUTTON */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 text-sm rounded bg-gray-800 text-white hover:bg-gray-900"
                    >
                        Back
                    </button>
                </div>
            </div>

            {/* PROPERTY MODAL */}
            {selectedProperty && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-4xl relative max-h-[90vh] overflow-y-auto">
                        <button
                            onClick={() => setSelectedProperty(null)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-lg font-bold">
                            ✕
                        </button>
                        <h2 className="text-xl font-bold mb-4">{selectedProperty.title}</h2>

                        <Grid>
                            <Item label="Property Type" value={selectedProperty.property_type} />
                            <Item label="Listing Type" value={selectedProperty.listing_type} />
                            <Item label="Price" value={`${selectedProperty.price} ${selectedProperty.price_unit} (${selectedProperty.price_type})`} />
                            <Item label="BHK" value={selectedProperty.bhk_type || "-"} />
                            <Item label="Bedrooms" value={selectedProperty.bedrooms || "-"} />
                            <Item label="Bathrooms" value={selectedProperty.bathrooms || "-"} />
                            <Item label="Area (sqft)" value={selectedProperty.area_sqft} />
                            <Item label="Floor" value={selectedProperty.unit_located_on_floor} />
                            <Item label="Levels" value={selectedProperty.no_of_levels} />
                            <Item label="Wings" value={selectedProperty.total_wings || "-"} />
                            <Item label="Entry Facing" value={selectedProperty.entry_facing_other || selectedProperty.entry_facing} />
                            <Item label="Flat Facing" value={selectedProperty.flat_facing || "-"} />
                            <Item label="Possession Status" value={selectedProperty.possession_status} />
                            <Item label="Address" value={selectedProperty.address} />
                            <Item label="Status" value={selectedProperty.status} />
                            <Item label="Category" value={selectedProperty.category?.name} />
                        </Grid>
                        {/* FACILITIES IN SINGLE FLEX ROW */}
                        <div className="mt-4">
                            <p className="mb-2 text-xs text-gray-500">Facilities</p>
                            <div className="flex gap-4 flex-wrap">
                                {selectedProperty.facilities?.map((fac) => (
                                    <div key={fac.id} className="flex flex-col items-center">
                                        <img
                                            src={`${IMAGE_BASE}${fac.facility.icon}`}
                                            alt={fac.facility.name}
                                            className="w-10 h-10 object-cover"
                                        />
                                        <span className="text-xs">{fac.facility.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* IMAGES IN SINGLE FLEX ROW */}
                        <div className="mt-6">
                            <p className="mb-2 text-xs text-gray-500">Images</p>
                            <div className="flex gap-2 overflow-x-auto">
                                {selectedProperty.images?.map((img) => (
                                    <img
                                        key={img.id}
                                        src={`${IMAGE_BASE}${img.image}`}
                                        alt="propertyImg"
                                        className="w-24 h-24 object-cover rounded border flex-shrink-0"
                                    />
                                ))}
                            </div>
                        </div>


                    </div>
                </div>
            )}


            {/* delete property modal */}
            {deleteProperty && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

                    <div className="bg-white rounded-2xl p-6 w-full max-w-md relative shadow-lg">

                        {/* Close Button */}
                        <button
                            onClick={() => setDeleteProperty(null)}
                            className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-lg font-bold"
                        >
                            ✕
                        </button>

                        {/* Title */}
                        <h2 className="text-lg font-semibold mb-4 text-gray-800">
                            Delete Property
                        </h2>

                        {/* Message */}
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete{" "}
                            <span className="font-medium text-gray-800">
                                {deleteProperty.title}
                            </span>?
                        </p>

                        {/* Buttons */}
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setDeleteProperty(null)}
                                className="px-4 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => {
                                    removeProperty(deleteProperty.id);
                                    setDeleteProperty(null);
                                }}
                                className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </>
    );
}

/* ===================== REUSABLE UI ===================== */
const Section = ({ title, children }) => (
    <div className="mb-10">
        <h4 className="mb-6 text-lg font-semibold text-gray-800">{title}</h4>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-39">{children}</div>
);

const Item = ({ label, value }) => {
    const isText = typeof value === "string" || typeof value === "number";

    return (
        <div>
            <p className="mb-1 text-xs text-gray-500">{label}</p>
            {isText ? (
                <p className="text-sm font-medium text-gray-800">{value || "-"}</p>
            ) : (
                <div className="text-sm font-medium text-gray-800">{value}</div>
            )}
        </div>
    );
};