import React from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";

export default function PropertyView() {
    const navigate = useNavigate();

    // 🔹 Static data (as provided by you)
    const propertyListing = {
        listingTitle: "Luxury Apartment in Mumbai",
        listingType: "Sale",
        propertyCategory: "Apartment",
        bhkType: "3BHK",
        location: "Mumbai",
        uploadPhoto: [
            " https://dummyimage.com/50x50/000/fff",
            "https://dummyimage.com/50x50/000/fff"
        ],
        price: "₹ 75,00,000",
        propertyFeatures: ["Parking", "Lift", "Gym"],
        environment: "Residential"
    };

    return (
        <>
            <PageBreadcrumb pageTitle="Property Detail" />

            <div
                className="
            rounded-2xl border border-gray-200 bg-white shadow-sm
            p-4 sm:p-6 md:p-6 lg:p-4
            w-full mx-auto
            max-w-[calc(100vw-var(--sidebar-space))]
            "
            >
                {/* DETAILS */}
                <Section title="User Details">
                    <Grid>
                        <Item label="Listing Title" value={propertyListing.listingTitle} />
                        <Item label="Listing Type" value={propertyListing.listingType} />
                        <Item label="Property Category" value={propertyListing.propertyCategory} />

                        <Item label="BHK Type" value={propertyListing.bhkType} />
                        <Item label="Price" value={propertyListing.price} />

                        <Item
                            label="Property Features"
                            value={propertyListing.propertyFeatures?.join(", ")}
                        />

                        <Item label="Environment" value={propertyListing.environment} />

                        <Item
                            label="Upload Photo"
                            value={
                                <div className="flex gap-2 flex-wrap">
                                    {propertyListing.uploadPhoto?.map((img, index) => (
                                        <img
                                            key={index}
                                            src={img}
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
        <h4 className="mb-6 text-lg font-semibold text-gray-800">
            {title}
        </h4>
        {children}
    </div>
);

const Grid = ({ children }) => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:gap-7 2xl:gap-x-32">
        {children}
    </div>
);

const Item = ({ label, value }) => {
    const isText = typeof value === "string" || typeof value === "number";

    return (
        <div>
            <p className="mb-1 text-xs text-gray-500">{label}</p>

            {isText ? (
                <p className="text-sm font-medium text-gray-800">
                    {value || "-"}
                </p>
            ) : (
                <div className="text-sm font-medium text-gray-800">
                    {value}
                </div>
            )}
        </div>
    );
};