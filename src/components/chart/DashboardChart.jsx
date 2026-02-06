import Chart from "react-apexcharts";

export default function DashboardChart({
    title,
    categories,
    seriesName,
    data,
    height = 310,
}) {
    const options = {
        chart: {
            type: "bar",
            height,
            width: "100%",
            toolbar: { show: false },
            redrawOnWindowResize: true,
            redrawOnParentResize: true,
        },

        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 4,
            },
        },

        colors: [
            "#465FFF", "#22C55E", "#F97316", "#EF4444",
            "#A855F7", "#14B8A6", "#EAB308", "#3B82F6",
            "#EC4899", "#8B5CF6", "#10B981", "#F59E0B",
        ],

        xaxis: {
            categories,
            labels: {
                show: true, // ✅ months hide
            },
        },

        legend: {
            show: false, // ✅ bottom colors/text hide
        },
        tooltip: {
            y: {
                formatter: (value, { dataPointIndex }) =>
                    `${categories[dataPointIndex]} : ${value}`,
            },
        },

        title: {
            text: title,
            align: "center",
        },
    };

    const series = [
        {
            name: seriesName,
            data,
        },
    ];

    return (
        <div className="w-full max-w-full overflow-hidden rounded-2xl my-4 border border-gray-300 bg-white p-5">
            <Chart
                options={options}
                series={series}
                type="bar"
                height={height}
                width="100%"
            />
        </div>
    );
}
