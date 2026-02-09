import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";
import TextArea from "../../components/form/input/TextArea";

/* -------- INITIAL FORM -------- */
const initialData = {
  title: "",
  description: "",
};

export default function AddStaticPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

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
    // 🔹 if using zod validation
    // const result = createCmsSchema.safeParse(form)
    // if (!result.success) { ... }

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
        type: "static", // optional flag
      };

      console.log("STATIC PAGE DATA:", payload);

      // 🔹 replace with real API
      // await addCmsPage(payload)

      toast.success("Content saved successfully");
      navigate("/faqs");

    } catch (error) {
      toast.error("Failed to save content");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Add FAQ" />

      <div
        className="
          rounded-2xl border border-gray-200 bg-white shadow-sm
          p-4 sm:p-6 md:p-6 lg:p-4
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
          transition-all duration-300
        "
      >
        <div className="grid gap-6">

          {/* -------- Title -------- */}
          <div>
            <Label>Title</Label>
            <Input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter title"
            />
            {errors.title && (
              <p className="text-xs text-red-400 px-1 mt-2">
                {errors.title}
              </p>
            )}
          </div>

          {/* -------- Description -------- */}
          <div>
            <Label>Description</Label>
            <TextArea
              value={form.description}
              onChange={(value) =>
                setForm((prev) => ({
                  ...prev,
                  description: value,
                }))
              }
              rows={6}
              placeholder="Enter description"
            />
            {errors.description && (
              <p className="text-xs text-red-400 px-1 mt-2">
                {errors.description}
              </p>
            )}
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
            {submitting ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>
    </>
  );
}
