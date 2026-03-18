import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { CiEdit } from "react-icons/ci";
import CommonTable from "../../components/common/CommonTable";
import Pagination from "../../components/common/Pagination";
import { MdDeleteOutline } from "react-icons/md";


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


export default function UsersTable() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [deleteRow, setDeleteRow] = useState(null);

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    const columns = [
        {
            key: "Img",
            label: "Img",
            type: "image"
        },
        {
            key: "Titel",
            label: "Titel",
        },
        {
            key: "First Name",
            label: "First Name",
        },
        {
            key: "Last Name",
            label: "Last Name",
        },
        {
            key: "Email",
            label: "Email",
        },
        {
            key: "Number",
            label: "Number",
        },

    ];


    const tableData = [
        {
            id: 1,
            Img: "https://dummyimage.com/50x50/000/fff",
            Titel: "Mr.",
            "First Name": "Rahul",
            "Last Name": "Sharma",
            Email: "rahul.sharma@example.com",
            Number: "9876543210",
        },
        {
            id: 2,
            Img: "https://dummyimage.com/50x50/000/fff",
            Titel: "Ms.",
            "First Name": "Sneha",
            "Last Name": "Gupta",
            Email: "sneha.gupta@example.com",
            Number: "9123456780",
        },
        {
            id: 3,
            Img: "https://dummyimage.com/50x50/000/fff",
            Titel: "Mrs.",
            "First Name": "Priya",
            "Last Name": "Verma",
            Email: "priya.verma@example.com",
            Number: "9988776655",
        },
        {
            id: 4,
            Img: "https://dummyimage.com/50x50/000/fff",
            Titel: "Mr.",
            "First Name": "Aman",
            "Last Name": "Yadav",
            Email: "aman.yadav@example.com",
            Number: "9012345678",
        },
    ];

    const totalCount = tableData.length;

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        return tableData.slice(start, end);
    }, [tableData, currentPage, perPage]);


    const handleDelete = () => {
        if (!deleteRow) return;

        setRows(prev => prev.filter(r => r.id !== deleteRow.id));
        toast.success("Deleted successfully");
        setDeleteRow(null);
    };


    const actions = (row) => {
        return (
            <div className="flex gap-2">
                <Button
                    size="sm"
                    variant="edit"
                    onClick={() => navigate(`/user/edit/${row.id}`)}
                    startIcon={<CiEdit size={18} />}
                />
                <Button
                    size="sm"
                    variant="delete"
                    onClick={() => setDeleteRow(row)}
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
            <PageBreadcrumb pageTitle="Users" />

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
                        data={paginatedData}
                        actions={actions}
                        currentPage={currentPage}
                        showAddButton={false}
                        addButtonText="Add User"
                        onAddClick={() => alert("Add button clicked")}
                        showSearch={true}
                    />

                    <Pagination
                        currentPage={currentPage}
                        totalPages={Math.ceil(totalCount / perPage)}
                        onPageChange={(page) => setCurrentPage(page)}
                    />
                </div>


            </div>

            {/* Delete modal */}
            <Modal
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
            </Modal>


        </>
    );
}
