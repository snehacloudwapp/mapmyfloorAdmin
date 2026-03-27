import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Button from "../../components/ui/button/Button";
import { toast } from "react-toastify";
import { updateCategory } from "../../api/services/Category";

export default function EditCategory() {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location.state;

    const [formData, setFormData] = useState({
        name: data?.name || ""
    });

    useEffect(() => {

    }, [])


    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateCategory(data.id, formData); // ✅ direct call
            toast.success("Category updated");
            navigate(-1);
        } catch (error) {
            console.log(error);
            toast.error("Update failed");
        }
    };

    const handleChange = (e, key) => {
        let { ...data } = formData;
        data[key] = e.target.value;
        setFormData({ ...formData, ...data })
    }




    return (
        <>

            <PageBreadCrumb pageTitle="Edit Category" />

            <div
                className="
                    rounded-2xl border border-gray-200 bg-white shadow-sm
                    p-4 sm:p-6 md:p-6 lg:p-4
                    w-full mx-auto
                    max-w-[calc(100vw-var(--sidebar-space))]
                    transition-all duration-300
                "
            >

                <ComponentCard title="Category Details">

                    <div className="grid grid-cols-12 gap-4">

                        {/* Title */}
                        <div className="col-span-6">
                            <form onSubmit={handleSubmit}>

                                <label className="block mb-1 font-medium">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => handleChange(e, "name")}
                                    className="w-full border rounded px-3 py-2"
                                />
                                {/* Save */}
                                <div className="mt-6">

                                    <Button type="submit" >Update</Button>

                                </div>
                            </form>

                        </div>

                    </div>






                </ComponentCard>

            </div>
        </>
    );
}
