import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import Badge from "../../components/ui/badge/Badge";
import { addCategory } from "../../api/services/Category";


/* -------- INITIAL FORM -------- */
const initialData = {
    title: "",
    description: "",
};

export default function AddCategory() {
    const navigate = useNavigate();
    const [formData, setformData] = useState({
        name: ""
    });
    const [errors, setErrors] = useState({});


    const addCategoryDetails = async () => {
        try {
            const res = await addCategory(formData);
            toast.success("Category Added Successfully");
            navigate(-1);
        } catch (error) {
            toast.error("Category not added");
            console.log(error)

        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("submit clicked");
        if (!formData.name.trim()) {
            setErrors({ name: "Name is required" });
            return;
        }
        setErrors({});
        console.log(formData);

        await addCategoryDetails()
    };

    /* -------- HANDLE CHANGE -------- */
    const handleChange = (e, name) => {
        console.log(name);
        console.log(e.target.value);


        let { ...data } = formData
        data[name] = e.target.value;
        setformData({ ...formData, ...data })
    };

    return (
        <>
            <PageBreadcrumb pageTitle="Add Category" />

            <div
                className="
          rounded-2xl border border-gray-200 bg-white shadow-sm
          p-4 sm:p-6 md:p-6 lg:p-4
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
          transition-all duration-300
        "
            >
                <form onSubmit={handleSubmit}>
                    {/* -------- Title -------- */}
                    <div>
                        <Label>Name</Label>
                        <Input
                            value={formData.name}
                            onChange={(e) => handleChange(e, "name")}
                            placeholder="Enter Name"
                        />
                        {errors.name && (
                            <p className="text-xs text-red-400 px-1 mt-2">
                                {errors.name}
                            </p>
                        )}
                    </div>
                    {/* -------- Actions -------- */}
                    <div className="mt-6 flex justify-end gap-3">
                        <Button variant="outline" onClick={() => navigate(-1)}>
                            Cancel
                        </Button>

                        <Button variant="primary" type="submit">Submit
                        </Button>
                    </div>
                </form>


            </div>
        </>
    );
}
