import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { toast } from "react-toastify";
import { deleteCategory, getCategory } from "../../api/services/Category";

export default function AllCategory() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);

    const [tableData, settableData] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);


    useEffect(() => {
        setCurrentPage(1);
    }, [search]);

    useEffect(() => {
        fetchAllCategory();
    }, [currentPage, perPage, search]);

    const fetchAllCategory = async () => {
        try {
            setLoading(true)
            const res = await getCategory(currentPage, perPage, search);
            // console.log(res.data);
            settableData(res.data)
            // setCurrentPage(res?.pagination.current_page);
            setTotalPages(res?.pagination.total_pages);
            setLoading(false)
        } catch (error) {
            console.log(error);
        }
    }

    const handleDeleteCategory = async (id) => {
        try {
            const res = await deleteCategory(id);
            await fetchAllCategory()
            toast.success("Category  deleted");
        } catch (error) {
            console.log(error);
            toast.error("Category not deleted");

        }
    }


    const columns = [
        {
            key: "name",
            label: "Name",
        },

    ];




    const actions = (row) => {
        return (
            <div className="flex gap-2">

                <Button
                    size="sm"
                    variant="view"
                    onClick={() => navigate(`/category/edit/${row.id}`, { state: row })}
                    startIcon={<CiEdit size={18} />}
                />
                {/* <Button
                    onClick={() => navigate("/category/view")}
                    size="sm"
                    variant="view"
                    startIcon={<IoIosEye size={20} />}
                /> */}


                <Button
                    size="sm"
                    variant="view"
                    onClick={() => handleDeleteCategory(row.id)}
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
            <PageBreadcrumb pageTitle="Categories" />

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
                        data={tableData}
                        actions={actions}
                        currentPage={currentPage}
                        showAddButton={true}
                        addButtonText="Add"
                        onAddClick={() => navigate("/addcategory")}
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



        </>
    );
}
