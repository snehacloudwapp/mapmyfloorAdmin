
import React from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { FaBuilding } from "react-icons/fa";

export default function ViewEnvironment() {
    const navigate = useNavigate();

    // 🔹 Static data (as provided by you)
    const propertyCategory = {
        Name: "Luxury Apartment",
        category: "Apartment",
        icon: "https://cdn-icons-png.flaticon.com/512/69/69524.png",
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
                <Section title="Property Details">
                    <Grid>
                        <Item label="type" value={propertyCategory.Name} />
                        <Item label=" Category Name" value={propertyCategory.category} />
                        <Item
                            label="Category"
                            value={
                                <div className="flex items-center gap-2">
                                    <img src={propertyCategory.icon} alt="" className="w-5 h-5" />
                                    <span>{propertyCategory.category}</span>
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