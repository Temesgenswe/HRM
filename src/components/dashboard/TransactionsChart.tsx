import { useState } from "react";
import { TrendingUp } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartDataPoint {
  month?: string;
  quarter?: string;
  year?: string;
  value: number;
}

interface ChartData {
  monthly: ChartDataPoint[];
  quarterly: ChartDataPoint[];
  annual: ChartDataPoint[];
}

interface TransactionsChartProps {
  data: ChartData;
}

const TransactionsChart = ({ data }: TransactionsChartProps) => {
  const [activeFilter, setActiveFilter] = useState<
    "monthly" | "quarterly" | "annual"
  >("monthly");

  const getActiveData = () => {
    switch (activeFilter) {
      case "monthly":
        return data.monthly;
      case "quarterly":
        return data.quarterly;
      case "annual":
        return data.annual;
      default:
        return data.monthly;
    }
  };

  const getActiveDataKey = () => {
    switch (activeFilter) {
      case "monthly":
        return "month";
      case "quarterly":
        return "quarter";
      case "annual":
        return "year";
      default:
        return "month";
    }
  };

  const activeData = getActiveData();
  const dataKey = getActiveDataKey();

  // Prepare chart data for Chart.js
  const chartData = {
    labels: activeData.map((point) => point[dataKey as keyof ChartDataPoint]),
    datasets: [
      {
        label: "Transactions",
        data: activeData.map((point) => point.value),
        borderColor: "#F1AB15",
        backgroundColor: "rgba(241, 171, 21, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#F1AB15",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: "#03522D",
        pointHoverBorderColor: "#ffffff",
      },
    ],
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        titleColor: "#03522D",
        bodyColor: "#03522D",
        borderColor: "#E3E3E3",
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function (context: { parsed: { y: number } }) {
            const value = context.parsed.y;
            if (value >= 1000000) {
              return `$${(value / 1000000).toFixed(1)}M`;
            } else if (value >= 1000) {
              return `$${(value / 1000).toFixed(1)}K`;
            }
            return `$${value.toFixed(0)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 12,
          },
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          color: "#F3F4F6",
          borderDash: [5, 5],
        },
        ticks: {
          color: "#6B7280",
          font: {
            size: 12,
          },
          callback: function (tickValue: string | number) {
            const value =
              typeof tickValue === "string" ? parseFloat(tickValue) : tickValue;
            if (value >= 1000000) {
              return `$${(value / 1000000).toFixed(0)}M`;
            } else if (value >= 1000) {
              return `$${(value / 1000).toFixed(0)}K`;
            }
            return `$${value.toFixed(0)}`;
          },
        },
        border: {
          display: false,
        },
        beginAtZero: true,
      },
    },
    elements: {
      point: {
        hoverRadius: 8,
      },
    },
    interaction: {
      intersect: false,
      mode: "index" as const,
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-[#E3E3E3] p-3 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#03522D]">Transactions</h3>
        <div className="flex gap-2">
          {(["monthly", "quarterly", "annual"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                activeFilter === filter
                  ? "bg-yellow-100 text-yellow-800"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-64 mt-auto">
        {/* Chart */}
        <Line data={chartData} options={chartOptions} />

        {/* Trend indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 text-green-600 bg-white bg-opacity-90 px-2 py-1 rounded-md">
          <TrendingUp className="h-4 w-4" />
          <span className="text-sm font-medium">+12.5%</span>
        </div>
      </div>
    </div>
  );
};

export default TransactionsChart;
