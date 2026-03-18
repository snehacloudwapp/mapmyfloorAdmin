import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";

export default function AllProperty() {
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
      key: "listingTitle",
      label: "Listing Title",
    },
    {
      key: "listingType",
      label: "Listing Type",
    },
    {
      key: "propertyCategory",
      label: "Property Category",
    },
    {
      key: "bhkType",
      label: "BHK Type",
    },
    {
      key: "location",
      label: "Location",
    },
    {
      key: "price",
      label: "Price",
    },
    {
      key: "cashBoxStatus",
      label: "Status",
    },

  ];

  const tableData = [
    {
      listingTitle: "Luxury Apartment",
      listingType: "Sale",
      propertyCategory: "Apartment",
      bhkType: "3BHK",
      location: "Delhi",
      price: 3200,
      cashBoxStatus: "Completed",
    },
    {
      listingTitle: "Modern Flat",
      listingType: "Rent",
      propertyCategory: "Apartment",
      bhkType: "2BHK",
      location: "Mumbai",
      price: 1800,
      cashBoxStatus: "Pending",
    },
    {
      listingTitle: "Independent House",
      listingType: "Sale",
      propertyCategory: "House",
      bhkType: "4BHK",
      location: "Jaipur",
      price: 4500,
      cashBoxStatus: "Completed",
    },
    {
      listingTitle: "Budget Flat",
      listingType: "Rent",
      propertyCategory: "Apartment",
      bhkType: "2BHK",
      location: "Indore",
      price: 2100,
      cashBoxStatus: "Rejected",
    },
    {
      listingTitle: "Premium Villa",
      listingType: "Sale",
      propertyCategory: "Villa",
      bhkType: "5BHK",
      location: "Noida",
      price: 3900,
      cashBoxStatus: "Completed",
    },
    {
      listingTitle: "Studio Apartment",
      listingType: "Rent",
      propertyCategory: "Studio",
      bhkType: "1BHK",
      location: "Bhopal",
      price: 2600,
      cashBoxStatus: "Pending",
    },
    {
      listingTitle: "Family House",
      listingType: "Sale",
      propertyCategory: "House",
      bhkType: "3BHK",
      location: "Patna",
      price: 5200,
      cashBoxStatus: "Completed",
    },
    {
      listingTitle: "Compact Flat",
      listingType: "Rent",
      propertyCategory: "Apartment",
      bhkType: "1BHK",
      location: "Lucknow",
      price: 1700,
      cashBoxStatus: "Pending",
    },
    {
      listingTitle: "Lake View Villa",
      listingType: "Sale",
      propertyCategory: "Villa",
      bhkType: "4BHK",
      location: "Udaipur",
      price: 3400,
      cashBoxStatus: "Completed",
    },
    {
      listingTitle: "City Apartment",
      listingType: "Rent",
      propertyCategory: "Apartment",
      bhkType: "2BHK",
      location: "Chandigarh",
      price: 2900,
      cashBoxStatus: "Rejected",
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
          onClick={() => navigate("/property/view")}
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
      <PageBreadcrumb pageTitle="Property" />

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
            title="Complete Property List"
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
