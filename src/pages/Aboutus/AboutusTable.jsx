import { useEffect, useState, useMemo } from "react";
import { getAboutList } from "../../api/aboutUs";
import { getImageUrl } from "../../utils/getImageUrl";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { CiEdit } from "react-icons/ci";
import CommonTable from "../../components/common/CommonTable";


/* ---------------- SORT ICONS ---------------- */
const icons = {
    asc: "▲",
    desc: "▼",
};

const stripHtml = (html = "") => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
};


export default function AboutusTable() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [deleteRow, setDeleteRow] = useState(null);

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);


    const columns = [
        {
            key: "image",
            label: "Image",
            type: "image",   // image show karega
        },
        {
            key: "name",
            label: "Name",
        },
        {
            key: "email",
            label: "Email",
            scroll: true,   // zyada text ho to scroll
        },
        {
            key: "status",
            label: "Status",
            type: "badge",  // Badge component lagega
        },
    ];
    const tableData = [
        {
            image: "https://i.pravatar.cc/40?img=1",
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            status: "Active",
        },
        {
            image: "https://i.pravatar.cc/40?img=2",
            name: "Sneha Gupta",
            email: "sneha@gmail.com",
            status: "Pending",
        },
    ];
    const actions = (row) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => console.log("Edit", row)}
                    className="px-2 py-1 bg-blue-500 text-white rounded"
                >
                    Edit
                </button>

                <button
                    onClick={() => console.log("Delete", row)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                >
                    Delete
                </button>
            </div>
        );
    };




    if (loading) {
        return <div className="p-6">Loading...</div>;
    }


    return (
        <>
            <PageBreadcrumb pageTitle="About Us" />

            <div
                className="
                    rounded-2xl border border-gray-200 bg-white shadow-sm
                    p-4 sm:p-6 md:p-6 lg:p-4
                    w-full mx-auto
                    max-w-[calc(100vw-var(--sidebar-space))]
                    transition-all duration-300
                "
            >

                {/* Table */}
                <div className="p-3">
                    <CommonTable
                        title="Users List"
                        columns={columns}
                        data={tableData}
                        actions={actions}
                        showAddButton={true}
                        addButtonText="Add User"
                        onAddClick={() => alert("Add button clicked")}
                        showSearch={true}
                    />
                </div>
                {/* Pagination */}
                {/* <div className="mt-6 flex items-center justify-end gap-2">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((p) => p - 1)}
                        className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <span className="text-sm font-medium text-gray-600">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                        className="rounded-lg border px-3 py-1 text-sm disabled:opacity-50"
                    >
                        Next
                    </button>
                </div> */}
            </div>

            {/* Delete modal */}
            {/* <Modal
                isOpen={!!deleteRow}
                onClose={() => setDeleteRow(null)}
                className="flex items-center justify-center max-w-[350px] m-4"
            >
                <div className="bg-gray-200 rounded-2xl shadow-xl w-full max-w-md p-6 animate-fadeIn">
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-red-100 text-red-600 rounded-full p-4 mb-4">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>

                        <h3 className="text-xl font-semibold mb-2 text-gray-800">Delete this item?</h3>
                        <p className="text-gray-500 mb-6">
                            This action cannot be undone. Are you sure you want to delete{" "}
                            <span className="font-medium text-gray-700">{deleteRow?.name}</span>?
                        </p>

                        <div className="flex justify-center gap-4 w-full">
                            <button
                                onClick={handleDelete}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                                Delete
                            </button>
                            <button
                                onClick={() => setDeleteRow(null)}
                                className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-semibold transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </Modal> */}


        </>
    );
}
