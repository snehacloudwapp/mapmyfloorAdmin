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
import { getAllUsers, updateUserStatus } from "../../api/services/Users";
import { IoIosEye } from "react-icons/io";
import { toast } from "react-toastify";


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
    const [totalPages, setTotalPages] = useState(1);

    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [deleteRow, setDeleteRow] = useState(null);

    const [loading, setLoading] = useState(true);
    const [tableData, settableData] = useState([]);




    const fetchAllUsers = async () => {
        try {
            setLoading(true);
            const res = await getAllUsers(currentPage, perPage, search);
            settableData(res.data);
            setTotalPages(res.pagination.total_pages);
            setCurrentPage(res.pagination.current_page);
            // console.log(res.data);

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllUsers();
    }, [currentPage, perPage, search]);


    useEffect(() => {
        setCurrentPage(1);

    }, [search]);

    const columns = [
        {
            key: "profile_image",
            label: "Img",
            type: "image"
        },
        {
            key: "first_name",
            label: "First Name ",
        },
        {
            key: "email",
            label: "Email",
        },

        {
            key: "phone",
            label: "Phone",
        },

        {
            key: "is_active",
            label: "Status",
            render: (row) => (
                <select
                    className="border rounded px-2 py-1"
                    value={row.is_active ? "block" : "unblock"}
                    onChange={(e) => handleStatusChange(row.id, e.target.value)}
                >
                    <option value="block">Block</option>
                    <option value="unblock">Unblock</option>
                </select>
            ),
        }

    ];

    const handleStatusChange = async (id, type) => {
        try {
            await updateUserStatus(id, { type });
            toast.success("Status updated successfully");
            fetchAllUsers()
        } catch (error) {
            console.log(error);
            toast.success("Status updated successfully");

        }
    }


    const handleDelete = () => {
        if (!deleteRow) return;

        settableData(prev => prev.filter(r => r.id !== deleteRow.id));
        toast.success("Deleted successfully");
        setDeleteRow(null);
    };

    const actions = (row) => {
        return (
            <div className="flex gap-2">
                {/* <Button
                    size="sm"
                    variant="edit"
                    startIcon={<CiEdit size={18} />}
                /> */}
                <Button
                    onClick={() => navigate(`/user/view/${row.id}`)}
                    size="sm"
                    variant="view"
                    startIcon={<IoIosEye size={20} />}
                />


                {/* <Button
                    size="sm"
                    variant="delete"
                    onClick={() => setDeleteRow(row)}
                    startIcon={<MdDeleteOutline size={18} />}
                /> */}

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
                        data={tableData}
                        actions={actions}
                        currentPage={currentPage}
                        showAddButton={false}
                        addButtonText="Add User"
                        onAddClick={() => navigate("/use/add")}
                        showSearch={true}
                        searchValue={search}
                        onSearchChange={setSearch}
                    />

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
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
