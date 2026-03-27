import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function PropertyView() {
    const navigate = useNavigate();
    const location = useLocation();
    const [propertyDetails, setPropertyDetails] = useState({});

    useEffect(() => {
        if (location.state) {
            setPropertyDetails(location.state); // Use state passed from AllProperty
        } else {
            // Optional: fallback if user directly opens the URL
            // navigate(-1); // Go back or call API
        }
    }, [location.state]);

    return (
        <>
            <PageBreadcrumb pageTitle="Property Detail" />

            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-6 md:p-6 lg:p-4 w-full mx-auto max-w-[calc(100vw-var(--sidebar-space))]">
                {/* DETAILS */}
                <Section title="Property Details">
                    <Grid>
                        <Item label="Title" value={propertyDetails?.title} />
                        <Item label="Property Type" value={propertyDetails?.property_type} />
                        <Item label="Listing Type" value={propertyDetails?.listing_type} />
                        <Item label="Category" value={propertyDetails?.category?.name} />
                        <Item label="Price" value={propertyDetails?.price} />
                        <Item label="Price Unit" value={propertyDetails?.price_unit} />
                        <Item label="Price Type" value={propertyDetails?.price_type} />
                        <Item label="BHK Type" value={propertyDetails?.bhk_type} />
                        <Item label="Bedrooms" value={propertyDetails?.bedrooms} />
                        <Item label="Bathrooms" value={propertyDetails?.bathrooms} />
                        <Item label="Area (sqft)" value={propertyDetails?.area_sqft} />
                        <Item label="Unit Located On Floor" value={propertyDetails?.unit_located_on_floor} />
                        <Item label="No of Levels" value={propertyDetails?.no_of_levels} />
                        <Item label="Total Wings" value={propertyDetails?.total_wings} />
                        <Item label="Entry Facing" value={propertyDetails?.entry_facing || propertyDetails?.entry_facing_other || "-"} />
                        <Item label="Flat Facing" value={propertyDetails?.flat_facing} />
                        <Item label="Possession Status" value={propertyDetails?.possession_status} />
                        <Item label="Address" value={propertyDetails?.address} />
                        <Item label="Latitude" value={propertyDetails?.latitude} />
                        <Item label="Longitude" value={propertyDetails?.longitude} />

                        <Item
                            label="Facilities"
                            value={
                                propertyDetails?.facilities?.map(f => f.facility.name).join(", ") || "-"
                            }
                        />

                        <Item
                            label="Images"
                            value={
                                <div className="flex gap-2 flex-wrap">
                                    {propertyDetails?.images?.map((img, index) => (
                                        <img
                                            key={index}
                                            src={`${import.meta.env.VITE_API_BASE_URL_FOR_IMAGES}${img.image}`}
                                            alt="property"
                                            className="w-16 h-16 object-cover rounded border"
                                        />
                                    ))}
                                </div>
                            }
                        />
                    </Grid>
                </Section>

                {/* ACTION */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="px-4 py-2 text-sm rounded bg-gray-800 text-white hover:bg-gray-900"
                    >
                        Back
                    </button>
                </div>
            </div>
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
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-32">{children}</div>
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