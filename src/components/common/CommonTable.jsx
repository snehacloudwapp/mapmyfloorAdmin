/* eslint-disable react/prop-types */
import {
    Table,
    TableBody,
    TableCell,
    TableHeader,
    TableRow,
} from "../ui/table";

import { useEffect, useState } from "react";
import Badge from "../ui/badge/Badge";

export default function CommonTable({
    title,
    columns,
    data,
    actions,
    showAddButton = true,
    addButtonText = "Add",
    onAddClick,
    showSearch = true,
    searchValue = "",
    searchPlaceholder = "Search...",
    onSearchChange,
    currentPage = 1,
    perPage = 10,
    showVisibilityFilter = false,
    visibilityOptions = [],
    onVisibilityChange,
}) {
    // const [searchTerm, setSearchTerm] = useState("");
    // const [visibilityFilter, setVisibilityFilter] = useState("all");


    const filteredData = data.filter((row) =>
        columns.some((col) => {
            const value = row[col.key];
            return (
                value &&
                value.toString().toLowerCase().includes(searchValue.toLowerCase())
            );
        })
    );
    const IMAGE_BASE = import.meta.env.VITE_API_BASE_URL_FOR_IMAGES;
    const DEFAULT_IMAGE = import.meta.env.VITE_DEFAULT_IMAGE_BASE_URL;

    return (
        <div className="overflow-hidden rounded-xl bg-white  ">

            {/* Header */}
            {/* <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-3 border-b border-gray-100"> */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4  border-b border-gray-100">
                <h3 className="font-semibold text-gray-800  text-lg">
                    {title}
                </h3>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">

                    {/* Visibility Filter */}
                    {showVisibilityFilter && visibilityOptions.length > 0 && (
                        <select
                            value={visibilityFilter}
                            onChange={(e) => {
                                setVisibilityFilter(e.target.value);
                                onVisibilityChange && onVisibilityChange(e.target.value);
                            }}
                            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                        >
                            <option value="all">All</option>
                            {visibilityOptions.map((opt) => (
                                <option key={opt} value={opt.toLowerCase()}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Search */}
                    {showSearch && (
                        <input
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchValue}
                            onChange={(e) => {

                                onSearchChange(e.target.value);
                            }}
                            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                        />
                    )}

                    {/* Add Button */}
                    {showAddButton && (
                        <button
                            onClick={onAddClick}
                            className="px-4 py-2 bg-[#522f2f] text-white rounded-lg text-sm"
                        >
                            + {addButtonText}
                        </button>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="max-w-full overflow-x-auto">
                <Table>
                    <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
                        <TableRow>

                            <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-theme-xs text-start">
                                S.No
                            </TableCell>

                            {columns.map((col) => (

                                <TableCell
                                    key={col.key}
                                    isHeader
                                    className={`px-5 py-3 font-medium text-gray-500 text-start ${col.className || ""}`}
                                >

                                    {col.label}
                                </TableCell>
                            ))}

                            {actions && (
                                <TableCell
                                    isHeader
                                    className="px-5 py-3 font-medium text-gray-500 text-theme-xs text-start"
                                >
                                    Action
                                </TableCell>
                            )}
                        </TableRow>
                    </TableHeader>

                    <TableBody className="divide-y divide-gray-100">
                        {filteredData.map((row, index) => (

                            <TableRow className="hover:bg-gray-200" key={index}>
                                <TableCell className="px-5 py-3 text-gray-600  text-theme-sm">
                                    {(currentPage - 1) * perPage + index + 1}
                                </TableCell>
                                {columns.map((col) => (
                                    <TableCell
                                        key={col.key}
                                        className={`px-5 py-3 text-gray-600  ${col.className || ""}`}
                                    >

                                        {col.render ? (
                                            col.render(row)
                                        ) : col.type === "image" ? (
                                            <img
                                                src={
                                                    row[col.key]
                                                        ? IMAGE_BASE + row[col.key]
                                                        : DEFAULT_IMAGE
                                                }
                                                className="w-10 h-10 rounded-full border"
                                                onError={(e) => {
                                                    e.target.src = DEFAULT_IMAGE;
                                                }}
                                            />
                                        ) : col.type === "team" ? (
                                            <div className="flex -space-x-2">
                                                {row[col.key]?.map((img, i) => (
                                                    <img
                                                        key={i}
                                                        src={img}
                                                        className="w-7 h-7 rounded-full border"
                                                    />
                                                ))}
                                            </div>
                                        ) :
                                            col.type === "badge" ? (
                                                <Badge
                                                    size="sm"
                                                    color={
                                                        row[col.key] === "Active" ||
                                                            row[col.key] === "active" ||
                                                            row[col.key] === "Yes" ||
                                                            row[col.key] === "yes" ||
                                                            row[col.key] === true
                                                            ? "success"
                                                            : row[col.key] === "Pending" ||
                                                                row[col.key] === "pending"
                                                                ? "warning"
                                                                : row[col.key] === "Approved" ||
                                                                    row[col.key] === "approved"
                                                                    ? "success"
                                                                    : row[col.key] === "Rejected" ||
                                                                        row[col.key] === "rejected"
                                                                        ? "error"
                                                                        : row[col.key] === "No" ||
                                                                            row[col.key] === "no"
                                                                            ? "warning"
                                                                            : "error"
                                                    }
                                                >
                                                    {String(row[col.key])}
                                                </Badge>
                                            )

                                                : col.scroll ? (
                                                    <div className="max-h-[90px] overflow-y-auto break-words">
                                                        {row[col.key]}
                                                    </div>
                                                ) : (
                                                    row[col.key]
                                                )}
                                    </TableCell>
                                ))}

                                {/* ---- ACTION BUTTONS ---- */}
                                {actions && (
                                    <TableCell className="px-5 py-3">{actions(row)}</TableCell>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                {/* No results message */}
                {filteredData.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                        No results found for "{searchValue}"
                    </div>
                )}
            </div>
        </div>
    );
}