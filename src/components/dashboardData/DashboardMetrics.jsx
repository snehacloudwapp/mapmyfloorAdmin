import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardChart from "../chart/DashboardChart";
import { getDashbord } from "../../api/services/Dashbord";



export default function DashboardMetrics() {
    const [totalData, settotalData] = useState({})
    const metrics = [
        {
            name: "Total Users",
            key: "blogs",
            value: totalData?.totalUsers || 0,
            path: "users",
            gradient: "from-purple-200 to-white",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-purple-600"
                >
                    <circle cx="12" cy="8" r="3" />
                    <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
                    <circle cx="5" cy="9" r="2" />
                    <path d="M1 20v-1a4 4 0 0 1 4-4" />
                    <circle cx="19" cy="9" r="2" />
                    <path d="M23 20v-1a4 4 0 0 0-4-4" />
                </svg>
            ),
        },
        {
            name: "Total Properties",
            key: "property",
            value: totalData?.totalProperties || 0,
            path: "allpropery",
            status: "All",
            gradient: "from-orange-200 to-white",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`w-6 h-6 text-orange-600`}
                >
                    {/* Briefcase */}
                    <rect x="3" y="7" width="18" height="13" rx="2" ry="2" />

                    {/* Handle */}
                    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />

                    {/* Middle line */}
                    <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
            ),
        },
        {
            name: "Pending Properties ",
            key: "pending_Properties",
            value: totalData?.pendingProperties || 0,
            path: "/allpropery",
            status: "Pending",
            gradient: "from-red-300 to-white",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-zinc-600"
                >
                    <path d="M12 2a6 6 0 0 0-4 10c.5.5 1 1.5 1 2h6c0-.5.5-1.5 1-2a6 6 0 0 0-4-10z" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                </svg>
            ),
        },
        {
            name: "Rejected Properties",
            key: "rejected_properties",
            value: totalData?.rejectedProperties || 0,
            path: "/allpropery",
            status: "Rejected",
            gradient: "from-blue-300 to-white",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-zinc-600"
                >
                    <path d="M12 2a6 6 0 0 0-4 10c.5.5 1 1.5 1 2h6c0-.5.5-1.5 1-2a6 6 0 0 0-4-10z" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                </svg>
            ),
        },
        {
            name: "Approved Properties",
            key: "approved_Properties",
            value: totalData?.approvedProperties || 0,
            path: "allpropery",
            status: "Approved",
            gradient: "from-green-200 to-white",
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-6 h-6 text-green-600"
                >
                    <path d="M3 12h7l2-5 4 10 2-5h3" />
                </svg>
            ),
        },



    ];
    useEffect(() => {
        getDashbordData()
    }, [])

    const getDashbordData = async () => {
        try {
            const res = await getDashbord();
            // console.log(res)
            settotalData(res)
        } catch (error) {
            console.log(error)
        }
    }

    const navigate = useNavigate();




    return (
        <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {metrics.map((item, index) => (
                    <div
                        key={index}
                        onClick={() =>
                            navigate(item.path, {
                                state: { status: item.status }
                            })
                        }
                        className={`flex cursor-pointer items-center gap-5 rounded-2xl border border-gray-200 bg-gradient-to-br ${item.gradient} p-6 transition hover:scale-[1.02] hover:shadow-lg`}
                    >
                        {/* Icon */}
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/70">
                            {item.icon}
                        </div>

                        {/* Text */}
                        <div>
                            <h4 className="text-2xl font-semibold text-gray-800">
                                {item.value}

                            </h4>

                            <span className="text-sm text-gray-500">
                                {item.name}
                            </span>
                        </div>
                    </div>
                ))}
            </div>




        </>
    );
}
