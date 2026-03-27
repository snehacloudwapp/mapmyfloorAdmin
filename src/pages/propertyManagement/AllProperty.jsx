import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";
import { getProperties, updatepropertystatus } from "../../api/services/Property";
import { toast } from "react-toastify";
import { useLocation } from "react-router-dom";

export default function AllProperty() {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [tableData, settableData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [rejectReason, setRejectReason] = useState("");





  const [statusFilter, setStatusFilter] = useState(
    location.state?.status || "All"
  );
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, search]);

  useEffect(() => {
    fetchAllproperty();
  }, [currentPage, statusFilter, search]);

  const fetchAllproperty = async () => {
    try {
      setLoading(true);
      const res = await getProperties(statusFilter, currentPage, perPage, search);
      settableData(res.data);
      setTotalPages(res.pagination.totalPages);
      // setCurrentPage(res.pagination.currentPage);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      key: "title",
      label: "Title",
    },
    {
      key: "property_type",
      label: "Property Type",
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        const currentRow = tableData.find(item => item.id === row.id);
        const status = currentRow.status.toLowerCase();

        // Rejected → plain text
        if (status === "rejected") {
          return <span className="text-sm font-medium">Rejected</span>;
        }

        // Dropdown options
        let options = [];
        if (status === "pending") {
          options = [
            { label: "Pending", value: "pending", hidden: true }, // shows by default
            { label: "Approved", value: "approved" },
            { label: "Reject", value: "rejected" },
          ];
        }

        if (status === "approved") {
          return <span className="text-sm font-medium">Approved</span>;
        }
        //  else if (status === "approved") {
        //   options = [
        //     { label: "Approved", value: "approved" },
        //     { label: "Reject", value: "rejected" },
        //   ];
        // }

        return (
          <select
            value={status}
            onChange={(e) => handleStatusChange(currentRow.id, e.target.value)}
            className="px-2 py-1 rounded border border-gray-300 text-sm font-medium"
          >
            {options.map(opt => (
              <option key={opt.value} value={opt.value} hidden={opt.hidden || false}>
                {opt.label}
              </option>
            ))}
          </select>
        );
      }
    }
  ];


  const handleStatusChange = (id, newStatus) => {
    const row = tableData.find(item => item.id === id);

    if (newStatus === "rejected") {
      setSelectedRow(row);
      setShowModal(true); // modal for reason
    } else {
      updateStatus(id, newStatus);
    }
  };

  const updateStatus = async (id, newStatus, rejection_reason = "") => {
    try {
      const payload = {
        status: newStatus.charAt(0).toUpperCase() + newStatus.slice(1),
        rejection_reason,
      };

      await updatepropertystatus(id, payload);

      await fetchAllproperty();


      toast.success("Status updated successfully");

    } catch (error) {
      console.log(error);
      toast("Status update failed");
    }
  };


  const actions = (row) => {
    return (
      <div className="flex gap-2">

        <Button
          onClick={() => navigate(`/property/view/${row.id}`, {
            state: row
          })}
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
      <PageBreadcrumb pageTitle="Properties" />
      <div className="flex gap-2 mb-4">
        {["All", "Pending", "Rejected", "Approved"].map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-1 rounded-sm border shadow-md transition-colors duration-200 ${statusFilter === status
              ? "bg-blue-500 text-white border-blue-500" // active
              : "bg-white text-gray-700 border-gray-300" // inactive
              }`}
          >
            {status}
          </button>
        ))}
      </div>
      <div
        className="rounded-2xl border border-gray-200 bg-white shadow-smp-4 sm:p-6 md:p-6 lg:p-4w-full mx-automax-w-[calc(100vw-var(--sidebar-space))]transition-all duration-300 " >
        {/* Table */}
        <div className="p-1">
          <CommonTable
            title="Complete Property List"
            columns={columns}
            data={tableData}
            actions={actions}
            currentPage={currentPage}
            showAddButton={false}
            addButtonText="Add User"
            onAddClick={() => alert("Add button clicked")}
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

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-lg font-semibold mb-3">
              Reject Reason
            </h2>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Enter reason..."
              className="w-full border border-gray-300 rounded p-2 mb-4"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowModal(false);
                  setRejectReason("");
                }}
                className="px-4 py-1 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  if (!rejectReason.trim()) {
                    alert("Please enter reason");
                    return;
                  }

                  updateStatus(selectedRow.id, "rejected", rejectReason);
                  setShowModal(false);
                  setRejectReason("");
                }}
                className="px-4 py-1 bg-red-500 text-white rounded"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
