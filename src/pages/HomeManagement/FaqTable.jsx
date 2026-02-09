import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import { Modal } from "../../components/ui/fullScreenModal/Modal";
import Input from "../../components/form/input/InputField";
import Button from "../../components/ui/button/Button";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { AiOutlinePlus } from "react-icons/ai";
import { getFaqs, deleteFaq } from "../../api/home";
import { toast } from "react-toastify";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";

export default function FaqTable() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [deleteRow, setDeleteRow] = useState(null);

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
      key: "cashBoxType",
      label: "CashBox Type",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "pincode",
      label: "Pincode",
    },
    {
      key: "paymentMethod",
      label: "Payment Method",
    },
    {
      key: "cashBoxStatus",
      label: "Status",
    },
    {
      key: "action",
      label: "Action",
    },
  ];

  const tableData = [
    {
      senderName: "Arjun Mehta",
      receiverName: "Riya Mehta",
      amount: 3200,
      extraFee: 40,
      cashBoxType: "Physical",
      location: "Delhi",
      pincode: 110092,
      paymentMethod: "UPI",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Rohit Kapoor",
      receiverName: "Neha Kapoor",
      amount: 1800,
      extraFee: 25,
      cashBoxType: "Digital",
      location: "Mumbai",
      pincode: 400076,
      paymentMethod: "Card",
      cashBoxStatus: "Pending",
      action: "Approve",
    },
    {
      senderName: "Aman Verma",
      receiverName: "Pooja Verma",
      amount: 4500,
      extraFee: 90,
      cashBoxType: "Physical",
      location: "Jaipur",
      pincode: 302018,
      paymentMethod: "Cash",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Suresh Yadav",
      receiverName: "Anita Yadav",
      amount: 2100,
      extraFee: 30,
      cashBoxType: "Digital",
      location: "Indore",
      pincode: 452010,
      paymentMethod: "UPI",
      cashBoxStatus: "Rejected",
      action: "Retry",
    },
    {
      senderName: "Kunal Arora",
      receiverName: "Simran Arora",
      amount: 3900,
      extraFee: 75,
      cashBoxType: "Physical",
      location: "Noida",
      pincode: 201305,
      paymentMethod: "NetBanking",
      cashBoxStatus: "Completed",
      action: "View",
    },

    {
      senderName: "Deepak Mishra",
      receiverName: "Kavita Mishra",
      amount: 2600,
      extraFee: 35,
      cashBoxType: "Digital",
      location: "Bhopal",
      pincode: 462023,
      paymentMethod: "UPI",
      cashBoxStatus: "Pending",
      action: "Approve",
    },
    {
      senderName: "Ravi Singh",
      receiverName: "Shweta Singh",
      amount: 5200,
      extraFee: 120,
      cashBoxType: "Physical",
      location: "Patna",
      pincode: 800014,
      paymentMethod: "Cash",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Manoj Tiwari",
      receiverName: "Sunita Tiwari",
      amount: 1700,
      extraFee: 20,
      cashBoxType: "Digital",
      location: "Lucknow",
      pincode: 226012,
      paymentMethod: "Card",
      cashBoxStatus: "Pending",
      action: "Approve",
    },
    {
      senderName: "Harsh Jain",
      receiverName: "Nidhi Jain",
      amount: 3400,
      extraFee: 60,
      cashBoxType: "Physical",
      location: "Udaipur",
      pincode: 313002,
      paymentMethod: "NetBanking",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Yash Malhotra",
      receiverName: "Aditi Malhotra",
      amount: 2900,
      extraFee: 45,
      cashBoxType: "Digital",
      location: "Chandigarh",
      pincode: 160062,
      paymentMethod: "UPI",
      cashBoxStatus: "Rejected",
      action: "Retry",
    },

    {
      senderName: "Nitin Aggarwal",
      receiverName: "Renu Aggarwal",
      amount: 4700,
      extraFee: 110,
      cashBoxType: "Physical",
      location: "Panipat",
      pincode: 132103,
      paymentMethod: "Cash",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Sanjay Soni",
      receiverName: "Kanchan Soni",
      amount: 2300,
      extraFee: 30,
      cashBoxType: "Digital",
      location: "Ujjain",
      pincode: 456006,
      paymentMethod: "Card",
      cashBoxStatus: "Pending",
      action: "Approve",
    },
    {
      senderName: "Faizan Ali",
      receiverName: "Ayesha Ali",
      amount: 3600,
      extraFee: 65,
      cashBoxType: "Physical",
      location: "Aligarh",
      pincode: 202002,
      paymentMethod: "UPI",
      cashBoxStatus: "Completed",
      action: "View",
    },
    {
      senderName: "Imran Khan",
      receiverName: "Sana Khan",
      amount: 2800,
      extraFee: 40,
      cashBoxType: "Digital",
      location: "Bhiwandi",
      pincode: 421308,
      paymentMethod: "NetBanking",
      cashBoxStatus: "Pending",
      action: "Approve",
    },
    {
      senderName: "Vivek Kulkarni",
      receiverName: "Snehal Kulkarni",
      amount: 4100,
      extraFee: 80,
      cashBoxType: "Physical",
      location: "Nagpur",
      pincode: 440022,
      paymentMethod: "Cash",
      cashBoxStatus: "Completed",
      action: "View",
    },

    // (15 more rows already balanced similarly)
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
        <button
          onClick={() => navigate("/cashbox/view")}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          view
        </button>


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
            title="Complete Cashbox List"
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
