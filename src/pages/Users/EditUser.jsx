import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import TextArea from "../../components/form/input/TextArea";

// 🔹 later replace with real APIs
// import { getStaticPageById, updateStaticPage } from "../../api/home";

/* -------- INITIAL FORM -------- */
const initialData = {
    title: "",
    description: "",
};

export default function EditUser() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [form, setForm] = useState(initialData);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    /* -------- LOAD EXISTING DATA -------- */
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // 🔹 replace with API
                // const res = await getStaticPageById(id)

                // mock data for now
                const res = {
                    title: "Privacy Policy",
                    description: "Existing content here...",
                };

                setForm({
                    title: res.title || "",
                    description: res.description || "",
                });

            } catch (error) {
                toast.error("Failed to load data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    /* -------- HANDLE CHANGE -------- */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    /* -------- SUBMIT -------- */
    const handleSubmit = async () => {
        if (!form.title.trim()) {
            setErrors({ title: "Title is required" });
            return;
        }

        if (!form.description.trim()) {
            setErrors({ description: "Description is required" });
            return;
        }

        setErrors({});

        try {
            setSubmitting(true);

            const payload = {
                title: form.title,
                description: form.description,
            };

            console.log("UPDATE DATA:", payload);

            // 🔹 replace with real API
            // await updateStaticPage(id, payload)

            toast.success("Content updated successfully");
            navigate("/faqs");

        } catch (error) {
            toast.error("Failed to update content");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <>
            <PageBreadcrumb pageTitle="Edit Profile" />

            <div
                className="
          rounded-2xl border border-gray-200 bg-white shadow-sm
          p-4 sm:p-6 md:p-6 lg:p-4
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
        "
            >
                <div className="grid gap-6">

                    {/* Image */}
                    <div>
                        <Label>Image URL</Label>
                        <Input
                            name="Img"
                            value={form.Img}
                            onChange={handleChange}
                            placeholder="Enter image URL"
                        />
                    </div>

                    {/* Title */}
                    <div>
                        <Label>Title</Label>
                        <Input
                            name="Titel"
                            value={form.Titel}
                            onChange={handleChange}
                            placeholder="Mr / Ms"
                        />
                    </div>

                    {/* First Name */}
                    <div>
                        <Label>First Name</Label>
                        <Input
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                            placeholder="Enter first name"
                        />
                    </div>

                    {/* Last Name */}
                    <div>
                        <Label>Last Name</Label>
                        <Input
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                            placeholder="Enter last name"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <Label>Email</Label>
                        <Input
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                        />
                    </div>

                    {/* Number */}
                    <div>
                        <Label>Number</Label>
                        <Input
                            name="number"
                            value={form.number}
                            onChange={handleChange}
                            placeholder="Enter number"
                        />
                    </div>


                </div>

                {/* -------- Actions -------- */}
                <div className="mt-6 flex justify-end gap-3">
                    <Button variant="outline" onClick={() => navigate(-1)}>
                        Cancel
                    </Button>

                    <Button
                        variant="primary"
                        onClick={handleSubmit}
                        disabled={submitting}
                    >
                        {submitting ? "Updating..." : "Update"}
                    </Button>
                </div>
            </div>
        </>
    );
}
