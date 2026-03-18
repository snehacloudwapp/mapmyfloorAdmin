import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";
import { FaCar, FaDog, FaDumbbell, FaTree, FaLeaf } from "react-icons/fa";

export default function AllEnvironment() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setLoading(false);
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    const columns = [
        {
            key: "icon",
            label: "Icon",
            render: (row) => {
                const iconMap = {
                    "Parking Lot": <FaCar />,
                    "Pet Allowed": <FaDog />,
                    "Gym": <FaDumbbell />,
                    "Garden": <FaTree />,
                    "Park": <FaLeaf />,
                };

                return (
                    <span className="text-xl text-blue-500">
                        {iconMap[row.name] || <FaLeaf />}
                    </span>
                );
            },
        },
        {
            key: "name",
            label: "Name",
        },

    ];
    const tableData = [
        { name: "Parking Lot" },
        { name: "Pet Allowed" },
        { name: "Gym" },
        { name: "Garden" },
        { name: "Park" },
    ];
    const totalCount = tableData.length;

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        return tableData.slice(start, end);
    }, [tableData, currentPage, perPage]);

    const actions = (row) => {
        return (
            <div className="flex gap-2">

                <Button
                    onClick={() => navigate("/allenviroment/views")}
                    size="sm"
                    variant="view"
                    startIcon={<IoIosEye size={20} />}
                />


            </div>
        );
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }


    return (
        <>
            <PageBreadcrumb pageTitle="All Category" />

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
                <div className="p-1">
                    <CommonTable
                        title="Complete Category List"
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



        </>
    );
}
