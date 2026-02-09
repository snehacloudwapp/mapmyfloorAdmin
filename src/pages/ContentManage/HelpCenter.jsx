import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import CommonTable from "../../components/common/CommonTable";
import Pagination from "../../components/common/Pagination";

/* ---------------- COLUMNS ---------------- */
const columns = [
    {
        key: "userName",
        label: "User Name",
    },
    {
        key: "query",
        label: "Query",
    },
];

export default function HelpCenter() {
    const navigate = useNavigate();

    const [perPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    /* ---------------- STATIC DATA (Replace with API later) ---------------- */
    const tableData = [
        { userName: "Haregewoin Worku", query: "test" },
        { userName: "Haregewoin Worku", query: "1" },
        { userName: "Joseph Schlitz", query: "gifufu" },
        { userName: "Mark Helo", query: "hiii" },
        {
            userName: "Geechie poet",
            query:
                "I'm having trouble with verification of my identity. the link is saying my session expired. how can I complete it?",
        },
        { userName: "arturo gonzalez", query: "help" },
        { userName: "Curtis Johnson", query: "how does it was work" },
        { userName: "Eric Wilson", query: "does a card come with the account" },
        { userName: "Carlos WYNNEL", query: "how do I add money from my debit card" },
        { userName: "Otis Roberts", query: "tell me how to use this app" },
        { userName: "Curtis Johnson", query: "how does it was work" },
        { userName: "Eric Wilson", query: "does a card come with the account" },
        { userName: "Carlos WYNNEL", query: "how do I add money from my debit card" },
        { userName: "Otis Roberts", query: "tell me how to use this app" },
    ];

    const totalCount = tableData.length;

    useEffect(() => {
        setLoading(false);
    }, []);

    /* ---------------- PAGINATION ---------------- */
    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        return tableData.slice(start, end);
    }, [tableData, currentPage, perPage]);

    /* ---------------- ACTIONS ---------------- */
    const actions = (row) => {
        return (
            <div className="flex gap-2">
                <button
                    onClick={() => console.log("View", row)}
                    className="px-2 py-1 bg-blue-500 text-white rounded"
                >
                    View
                </button>
            </div>
        );
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <>
            <PageBreadcrumb pageTitle="Help Center" />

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
                        title="User Queries"
                        columns={columns}
                        data={paginatedData}
                        // actions={actions}
                        currentPage={currentPage}
                        showAddButton={false}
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
