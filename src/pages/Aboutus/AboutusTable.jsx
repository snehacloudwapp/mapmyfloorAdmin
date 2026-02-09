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


export default function AboutusTable() {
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
            key: "senderName",
            label: "Sender Name",
        },
        {
            key: "receiverName",
            label: "Receiver Name",
        },
        {
            key: "amount",
            label: "Amount",
        },
        {
            key: "extraFee",
            label: "Extra Fee",
        },
        {
            key: "location",
            label: "Location",
        },
        {
            key: "pincode",
            label: "Pincode",
        },
    ];



    const tableData = [
        {
            senderName: "Rahul Sharma",
            receiverName: "Sneha Gupta",
            amount: 2500,
            extraFee: 50,
            location: "Delhi",
            pincode: 110001,
        },
        {
            senderName: "Amit Verma",
            receiverName: "Riya Singh",
            amount: 1800,
            extraFee: 30,
            location: "Mumbai",
            pincode: 400001,
        },
        {
            senderName: "Pankaj Kumar",
            receiverName: "Neha Sharma",
            amount: 3200,
            extraFee: 70,
            location: "Jaipur",
            pincode: 302001,
        },
        {
            senderName: "Sneha Gupta",
            receiverName: "Rahul Sharma",
            amount: 1500,
            extraFee: 20,
            location: "Indore",
            pincode: 452001,
        },
        {
            senderName: "Vikas Malhotra",
            receiverName: "Anjali Mehta",
            amount: 4200,
            extraFee: 100,
            location: "Bangalore",
            pincode: 560001,
        },
        {
            senderName: "Rohit Yadav",
            receiverName: "Kavita Joshi",
            amount: 2100,
            extraFee: 40,
            location: "Pune",
            pincode: 411001,
        },
        {
            senderName: "Manish Jain",
            receiverName: "Priya Kapoor",
            amount: 3600,
            extraFee: 60,
            location: "Chandigarh",
            pincode: 160017,
        },
        {
            senderName: "Saurabh Mishra",
            receiverName: "Nidhi Mishra",
            amount: 1900,
            extraFee: 25,
            location: "Lucknow",
            pincode: 226001,
        },
        {
            senderName: "Kunal Arora",
            receiverName: "Simran Kaur",
            amount: 2800,
            extraFee: 45,
            location: "Amritsar",
            pincode: 143001,
        },
        {
            senderName: "Deepak Chauhan",
            receiverName: "Pooja Chauhan",
            amount: 5000,
            extraFee: 120,
            location: "Noida",
            pincode: 201301,
        },

        // -------- 11–20 --------
        {
            senderName: "Rakesh Singh",
            receiverName: "Meenal Singh",
            amount: 2400,
            extraFee: 35,
            location: "Bhopal",
            pincode: 462001,
        },
        {
            senderName: "Arjun Patel",
            receiverName: "Kriti Patel",
            amount: 3100,
            extraFee: 55,
            location: "Ahmedabad",
            pincode: 380001,
        },
        {
            senderName: "Naveen Kumar",
            receiverName: "Shalini Kumar",
            amount: 1700,
            extraFee: 20,
            location: "Patna",
            pincode: 800001,
        },
        {
            senderName: "Siddharth Roy",
            receiverName: "Ananya Roy",
            amount: 4600,
            extraFee: 90,
            location: "Kolkata",
            pincode: 700001,
        },
        {
            senderName: "Mohit Bansal",
            receiverName: "Isha Bansal",
            amount: 2950,
            extraFee: 50,
            location: "Gurgaon",
            pincode: 122001,
        },
        {
            senderName: "Alok Mishra",
            receiverName: "Ritu Mishra",
            amount: 1850,
            extraFee: 25,
            location: "Gwalior",
            pincode: 474001,
        },
        {
            senderName: "Harsh Vardhan",
            receiverName: "Neetu Vardhan",
            amount: 5200,
            extraFee: 130,
            location: "Faridabad",
            pincode: 121001,
        },
        {
            senderName: "Pradeep Soni",
            receiverName: "Kanchan Soni",
            amount: 2600,
            extraFee: 45,
            location: "Udaipur",
            pincode: 313001,
        },
        {
            senderName: "Yogesh Rawat",
            receiverName: "Pallavi Rawat",
            amount: 3400,
            extraFee: 65,
            location: "Dehradun",
            pincode: 248001,
        },
        {
            senderName: "Ankit Saxena",
            receiverName: "Swati Saxena",
            amount: 2250,
            extraFee: 30,
            location: "Bareilly",
            pincode: 243001,
        },

        // -------- 21–30 --------
        {
            senderName: "Karan Oberoi",
            receiverName: "Radhika Oberoi",
            amount: 4100,
            extraFee: 85,
            location: "Ludhiana",
            pincode: 141001,
        },
        {
            senderName: "Sunil Tiwari",
            receiverName: "Aarti Tiwari",
            amount: 1600,
            extraFee: 15,
            location: "Rewa",
            pincode: 486001,
        },
        {
            senderName: "Varun Khanna",
            receiverName: "Neha Khanna",
            amount: 3800,
            extraFee: 70,
            location: "Panipat",
            pincode: 132103,
        },
        {
            senderName: "Ashish Gupta",
            receiverName: "Shikha Gupta",
            amount: 2900,
            extraFee: 55,
            location: "Agra",
            pincode: 282001,
        },
        {
            senderName: "Nitin Agarwal",
            receiverName: "Poonam Agarwal",
            amount: 4700,
            extraFee: 110,
            location: "Mathura",
            pincode: 281001,
        },
        {
            senderName: "Sanjay Malviya",
            receiverName: "Rekha Malviya",
            amount: 2050,
            extraFee: 35,
            location: "Ujjain",
            pincode: 456001,
        },
        {
            senderName: "Rajeev Nair",
            receiverName: "Anu Nair",
            amount: 3550,
            extraFee: 60,
            location: "Kochi",
            pincode: 682001,
        },
        {
            senderName: "Vivek Kulkarni",
            receiverName: "Snehal Kulkarni",
            amount: 4400,
            extraFee: 95,
            location: "Nagpur",
            pincode: 440001,
        },
        {
            senderName: "Imran Khan",
            receiverName: "Sana Khan",
            amount: 2700,
            extraFee: 40,
            location: "Bhiwandi",
            pincode: 421302,
        },
        {
            senderName: "Faizan Ali",
            receiverName: "Ayesha Ali",
            amount: 3300,
            extraFee: 60,
            location: "Aligarh",
            pincode: 202001,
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
