import { useState } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Input from "../../components/form/input/InputField";
import CKTextEditor from "../../components/editor/CKTextEditor";
import Button from "../../components/ui/button/Button";

export default function TermsCondition() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    const payload = {
      title,
      description,
    };

    console.log("Terms & Conditions DATA:", payload);

    // 🔹 Later replace with API
    // await createFaq(payload)
  };

  return (
    <>
      <PageBreadcrumb pageTitle="Terms & Conditions" />

      <div
        className="
          rounded-2xl bg-white
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
          transition-all duration-300
        "
      >
        <ComponentCard title="Add Terms & Conditions Details">
          
          {/* -------- Title Input -------- */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Title
            </label>

            <Input
              placeholder="Enter Terms & Conditions title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* -------- Description Editor -------- */}
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Description
            </label>

            <CKTextEditor
              value={description}
              onChange={setDescription}
              placeholder="Write Terms & Conditions description..."
            />
          </div>

          {/* -------- Preview (optional — you already had this) -------- */}
          {/* <pre className="rounded-lg bg-gray-100 p-3 text-sm mb-5 text-wrap">
            {description}
          </pre> */}

          {/* -------- Submit Button -------- */}
          <Button onClick={handleSubmit}>
            Save Terms & Conditions
          </Button>

        </ComponentCard>
      </div>
    </>
  );
}
