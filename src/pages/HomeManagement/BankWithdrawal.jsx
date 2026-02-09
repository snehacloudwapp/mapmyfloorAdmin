import React from 'react'
import PageBreadCrumb from '../../components/common/PageBreadCrumb';
import { useState, useEffect, useMemo } from 'react';
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";

const BankWithdrawal = () => {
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
            key: "name",
            label: "Name",
        },
        {
            key: "withdrawGuid",
            label: "Withdraw GUID",
        },
        {
            key: "amount",
            label: "Amount",
        },
        {
            key: "commission",
            label: "Commission",
        },
        {
            key: "state",
            label: "State",
        },
        {
            key: "date",
            label: "Date",
        },
    ];


    const tableData = [
        {
            name: "Arjun Mehta",
            withdrawGuid: "WD-9F3A21",
            amount: 3200,
            commission: 40,
            state: "Delhi",
            date: "2025-01-12",
        },
        {
            name: "Rohit Kapoor",
            withdrawGuid: "WD-7C8B12",
            amount: 1800,
            commission: 25,
            state: "Maharashtra",
            date: "2025-01-13",
        },
        {
            name: "Aman Verma",
            withdrawGuid: "WD-5A91DE",
            amount: 4500,
            commission: 90,
            state: "Rajasthan",
            date: "2025-01-14",
        },
        {
            name: "Suresh Yadav",
            withdrawGuid: "WD-33E8AC",
            amount: 2100,
            commission: 30,
            state: "Madhya Pradesh",
            date: "2025-01-15",
        },
        {
            name: "Kunal Arora",
            withdrawGuid: "WD-88B2FA",
            amount: 3900,
            commission: 75,
            state: "Uttar Pradesh",
            date: "2025-01-16",
        },
        {
            name: "Deepak Mishra",
            withdrawGuid: "WD-1D7C9B",
            amount: 2600,
            commission: 35,
            state: "Madhya Pradesh",
            date: "2025-01-17",
        },
        {
            name: "Ravi Singh",
            withdrawGuid: "WD-FA22D4",
            amount: 5200,
            commission: 120,
            state: "Bihar",
            date: "2025-01-18",
        },
        {
            name: "Manoj Tiwari",
            withdrawGuid: "WD-6C09E1",
            amount: 1700,
            commission: 20,
            state: "Uttar Pradesh",
            date: "2025-01-19",
        },
        {
            name: "Harsh Jain",
            withdrawGuid: "WD-B31E77",
            amount: 3400,
            commission: 60,
            state: "Rajasthan",
            date: "2025-01-20",
        },
        {
            name: "Yash Malhotra",
            withdrawGuid: "WD-2F91AA",
            amount: 2900,
            commission: 45,
            state: "Punjab",
            date: "2025-01-21",
        },
        {
            name: "Nitin Aggarwal",
            withdrawGuid: "WD-91C3EE",
            amount: 4700,
            commission: 110,
            state: "Haryana",
            date: "2025-01-22",
        },
        {
            name: "Sanjay Soni",
            withdrawGuid: "WD-44DE20",
            amount: 2300,
            commission: 30,
            state: "Madhya Pradesh",
            date: "2025-01-23",
        },
        {
            name: "Faizan Ali",
            withdrawGuid: "WD-0A77F9",
            amount: 3600,
            commission: 65,
            state: "Uttar Pradesh",
            date: "2025-01-24",
        },
        {
            name: "Imran Khan",
            withdrawGuid: "WD-5BE621",
            amount: 2800,
            commission: 40,
            state: "Maharashtra",
            date: "2025-01-25",
        },
        {
            name: "Vivek Kulkarni",
            withdrawGuid: "WD-9A8C11",
            amount: 4100,
            commission: 80,
            state: "Maharashtra",
            date: "2025-01-26",
        },
    ];


    const totalCount = tableData.length;

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        return tableData.slice(start, end);
    }, [tableData, currentPage, perPage]);



    if (loading) {
        return <div className="p-6">Loading...</div>;
    }
    return (
        <>
            <PageBreadCrumb pageTitle=" Users" />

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
                        title="Withdrawal To BankList List"
                        columns={columns}
                        data={paginatedData}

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
    )
}

export default BankWithdrawal;