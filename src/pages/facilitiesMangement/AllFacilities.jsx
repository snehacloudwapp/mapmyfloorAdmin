import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Button from "../../components/ui/button/Button";
import Pagination from "../../components/common/Pagination";
import CommonTable from "../../components/common/CommonTable";
import { IoIosEye } from "react-icons/io";
import { FaCar, FaDog, FaDumbbell, FaTree, FaLeaf } from "react-icons/fa";
import { allfacilities, deletefacilities } from "../../api/services/Facilities";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";
import { toast } from "react-toastify";

export default function AllFacilities() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [tableData, settableData] = useState([])

    useEffect(() => {
        setLoading(false);
    }, []);
    useEffect(() => {
        setCurrentPage(1);
    }, [search]);


    useEffect(() => {
        fetchAllfacilities();
    }, [currentPage, perPage, search]);

    const fetchAllfacilities = async () => {
        try {
            const res = await allfacilities(currentPage, perPage, search);
            // console.log(res);
            settableData(res.data)
            setTotalPages(res.pagination.total_pages);
            // setCurrentPage(res.pagination.current_page);


        } catch (error) {
            console.log(error)
        }
    }


    const removeFacility = async (id) => {
        try {
            const res = await deletefacilities(id);
            await fetchAllfacilities()
            toast.success("Facilitie  deleted");
        } catch (error) {
            console.log(error);
            toast.error("Facilitie not deleted");

        }
    }

    const columns = [
        {
            key: "icon",
            label: "Icon",
            render: (row) => {
                const BASE_URL = import.meta.env.VITE_API_BASE_URL_FOR_IMAGES;

                return (
                    <img
                        src={row.icon ? BASE_URL + row.icon : "/default.png"}
                        className="w-10 h-10 rounded-full border"
                    />
                );
            }
        },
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
                    onClick={() =>
                        navigate(`/facilities/edit/${row.id}`, {
                            state: row
                        })
                    }
                    startIcon={<CiEdit size={18} />}
                />
                {/* <Button
                    onClick={() => navigate("/property/view")}
                    size="sm"
                    variant="view"
                    startIcon={<IoIosEye size={20} />}
                /> */}


                <Button
                    size="sm"
                    variant="view"
                    onClick={() => removeFacility(row.id)}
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
            <PageBreadcrumb pageTitle="Facilities" />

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
                        title="Complete List"
                        columns={columns}
                        data={tableData}
                        actions={actions}
                        currentPage={currentPage}
                        showAddButton={true}
                        addButtonText="Add"
                        onAddClick={() => navigate("/addfacilities")}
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
