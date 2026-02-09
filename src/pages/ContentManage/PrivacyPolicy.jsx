import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function PrivacyPolicy() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    const payload = {
      title,
      description,
      type: "privacy_policy", // optional flag if backend uses same table
    };

    console.log("Privacy Policy DATA:", payload);

    // 🔹 Later replace with API
    // await createPrivacyPolicy(payload)
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Privacy Policy" />

      <div
        className="
          rounded-2xl bg-white
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
          transition-all duration-300
        "
      >
        <ComponentCard title="Add Privacy Policy Details">
          
          {/* -------- Title -------- */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Title
            </label>

            <Input
              placeholder="Enter Privacy Policy title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* -------- Description -------- */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <CKTextEditor
              value={description}
              onChange={setDescription}
              placeholder="Write Privacy Policy description..."
            />
          </div>

          {/* -------- Preview -------- */}
          {/* <pre className="rounded-lg bg-gray-100 p-3 text-sm mb-5">
            {description}
          </pre> */}

          {/* -------- Button -------- */}
          <Button onClick={handleSubmit}>
            Save Privacy Policy
          </Button>

        </ComponentCard>
      </div>
    </>
  );
}
