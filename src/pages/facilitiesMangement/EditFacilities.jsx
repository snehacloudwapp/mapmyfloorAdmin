import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";
import { toast } from "react-toastify";
import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import { updatefacilities } from "../../api/services/Facilities";

export default function EditFacilities() {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location.state; // old facility data

    const IMAGE_BASE = import.meta.env.VITE_API_BASE_URL_FOR_IMAGES;

    // Initialize formData with old name and old icon path
    const [formData, setFormData] = useState({
        name: data?.name || "",
        icon: null,          // new file if user selects
        oldIcon: data?.icon || "" // old icon path from backend
    });

    const handleChange = (e, key) => {
        if (key === "icon") {
            setFormData(prev => ({ ...prev, icon: e.target.files[0] }));
        } else {
            setFormData(prev => ({ ...prev, [key]: e.target.value }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formPayload = new FormData();
            formPayload.append("name", formData.name);
            if (formData.icon) {
                // append new file only if user selected one
                formPayload.append("icon", formData.icon);
            }

            await updatefacilities(data.id, formPayload);
            toast.success("Facility updated successfully");
            navigate(-1);
        } catch (error) {
            console.error(error);
            toast.error("Update failed");
        }
    };

    return (
        <>
            <PageBreadCrumb pageTitle="Edit Facility" />

            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-4 sm:p-6 lg:p-4 w-full mx-auto max-w-[calc(100vw-var(--sidebar-space))]">
                <ComponentCard title="Facility Details">
                    <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            {/* Name */}
                            <div>
                                <Label>Name</Label>
                                <Input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => handleChange(e, "name")}
                                    className="w-full border rounded px-3 py-2"
                                />
                            </div>

                            {/* Icon */}
                            <div className="mt-4">
                                <Label>Image</Label>
                                <Input
                                    type="file"
                                    onChange={(e) => handleChange(e, "icon")}
                                />

                                {/* Show preview: new file if selected, otherwise old icon */}
                                {formData.icon ? (
                                    <img
                                        src={URL.createObjectURL(formData.icon)}
                                        alt="preview"
                                        className="w-16 h-16 object-cover rounded mt-2"
                                    />
                                ) : formData.oldIcon ? (
                                    <img
                                        src={`${IMAGE_BASE}${formData.oldIcon}`}
                                        alt="current"
                                        className="w-16 h-16 object-cover rounded mt-2"
                                    />
                                ) : null}
                            </div>

                            {/* Submit */}
                            <div className="mt-6">
                                <Button type="submit">Update</Button>
                            </div>
                        </div>
                    </form>
                </ComponentCard>
            </div>
        </>
    );
}