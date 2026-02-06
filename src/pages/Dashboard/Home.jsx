import { useEffect, useState } from "react";
import DashboardChart from "../../components/chart/DashboardChart";
import PageBreadCrumb from "../../components/common/PageBreadCrumb";
import DashboardMetrics from "../../components/dashboardData/DashboardMetrics";


export default function Home() {
  const [selectedYear, setSelectedYear] = useState(null);
  const chartYear = selectedYear || "2023";



  const chartDataByYear = {
    2023: {
      title: "Revenue 2023",
      data: [10, 15, 20, 25, 18, 22, 28, 30, 26, 29, 35, 40],
    },
    2024: {
      title: "Revenue 2024",
      data: [12, 18, 25, 30, 22, 28, 35, 40, 32, 38, 45, 50],
    },
    2025: {
      title: "Revenue 2025",
      data: [15, 20, 28, 35, 26, 32, 40, 45, 38, 44, 50, 55],
    },
  };

  const topUsers = [
    {
      name: "Murry blake johnston",
      phone: "1 8706622056",
      amount: 20690.8,
    },
    {
      name: "Michael Helo",
      phone: "1 3108800876",
      amount: 19846.11,
    },
    {
      name: "Angelo Lattas",
      phone: "1 8187433874",
      amount: 615,
    },
    {
      name: "Addison George",
      phone: "1 7863268587",
      amount: 80,
    },
    {
      name: "Alan Wrench",
      phone: "1 8052467116",
      amount: 5,
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 300);
  }, []);

  return (
    <>
      {/* Top Section */}
      <div
        className="bg-white p-2 sm:p-6 md:p-6 lg:p-2 w-full mx-auto max-w-[calc(100vw-var(--sidebar-space))] transition-all duration-300" >

        <div className="grid gap-4 md:gap-6">
          <div className="col-span-12 xl:col-span-7 space-y-6">
            <DashboardMetrics />

          </div>
        </div>

        {/* year select */}
        <div className=" items-center  my-4 px-5 py-4  border border-gray-200 rounded-2xl">
          
          <div className="flex justify-between my-2 px-5 py-3">
            <h2 className="text-lg font-semibold text-gray-900">
              Total Users
            </h2>

            <select
              value={selectedYear ?? ""}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="" disabled>Select year</option>
              <option value="2023">2023</option>
              <option value="2024">2024</option>
              <option value="2025">2025</option>
            </select>
          </div>


          {chartYear && (
            <DashboardChart
              title={chartDataByYear[chartYear].title}
              categories={[
                "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
              ]}
              seriesName="Revenue"
              data={chartDataByYear[chartYear].data}
            />

          )}

        </div>

        <div className="w-full rounded-2xl border border-gray-200 bg-white overflow-hidden">

          {/* Header */}
          <div className="px-5 py-4 border-b border-gray-200 rounded-t-2xl">
            <h2 className="text-lg font-semibold text-gray-900">
              Top Spending Users
            </h2>
          </div>

          {/* List */}
          <div>
            {topUsers.map((user, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-5 py-4 border-b border-gray-200 last:border-b-0"
              >
                {/* Left */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {user.phone}
                  </p>
                </div>

                {/* Right */}
                <div className="font-semibold text-gray-900">
                  + ${user.amount}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

    </>
  );
}
