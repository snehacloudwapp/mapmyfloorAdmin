import { useEffect, useState, useMemo } from "react";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import CommonTable from "../../components/common/CommonTable";
import Pagination from "../../components/common/Pagination";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/button/Button";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";

/* ---------------- COLUMNS ---------------- */
const columns = [
  {
    key: "title",
    label: "Title",
  },
  {
    key: "description",
    label: "Description",
  },
];

/* ---------------- STATIC FAQ DATA ---------------- */
const faqData = [
  {
    id: 1,
    title: "How do I create an account?",
    description: "Download the app and sign up using your email or phone number.",
  },
  {
    id: 2,
    title: "How do I reset my password?",
    description: "Click on forgot password and follow the reset instructions.",
  },
  {
    id: 3,
    title: "How can I add money?",
    description: "You can add money using debit card, credit card, or UPI.",
  },
  {
    id: 4,
    title: "Is my data secure?",
    description: "Yes, we use industry standard encryption for all data.",
  },
  {
    id: 5,
    title: "How do I contact support?",
    description: "Use the support section inside the app.",
  },
  {
    id: 6,
    title: "Can I delete my account?",
    description: "Yes, go to settings → account → delete account.",
  },
];

export default function Faqs() {
  const navigate = useNavigate();
  const [perPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const totalCount = faqData.length;

  /* ---------------- PAGINATION ---------------- */
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;
    return faqData.slice(start, end);
  }, [currentPage, perPage]);

  /* ---------------- ACTION BUTTONS ---------------- */
  const actions = (row) => {
    return (
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="edit"
          onClick={() => navigate(`/faqs/edit/${item.id}`)}
          startIcon={<CiEdit size={18} />}
        />
        <Button
          size="sm"
          variant="delete"
          onClick={() => setDeleteRow(item)}
          startIcon={<MdDeleteOutline size={18} />}
        />
      </div>
    );
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <>
      <PageBreadcrumb pageTitle="FAQ" />

      <div
        className="
          rounded-2xl border border-gray-200 bg-white shadow-sm
          p-4 sm:p-6 md:p-6 lg:p-4
          w-full mx-auto
          max-w-[calc(100vw-var(--sidebar-space))]
          transition-all duration-300
        "
      >
        <div className="p-3">
          <CommonTable
            title="FAQ List"
            columns={columns}
            data={paginatedData}
            actions={actions}
            currentPage={currentPage}
            showAddButton={true}
            addButtonText="Add FAQ"
            onAddClick={() => navigate("/add/faqs")}
            showSearch={true}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(totalCount / perPage)}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
      </div>
    </>
  );
}
