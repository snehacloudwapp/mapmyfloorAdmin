import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";

export default function AllCategory() {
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
            key: "Name",
            label: "Name",
        },
        {
            key: "category",
            label: "Category",
        },
    ];

    const tableData = [
        {
            Name: "Luxury Apartment",
            category: "Apartment",
        },
        {
            Name: "Modern Flat",
            category: "Apartment",
        },
        {
            Name: "Independent House",
            category: "House",
        },
        {
            Name: "Premium Villa",
            category: "Villa",
        },
        {
            Name: "Hotel Paradise",
            category: "Hotel",
        },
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
                    onClick={() => navigate("/category/view")}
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
