import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Pie } from "react-chartjs-2";
import "../charts/ChartSetup";

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get("/reports");
        setReports(res.data);
      } catch (err) {
        console.error("Failed to load reports");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading reports...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-semibold text-gray-800 mb-8">
        📊 Daily History
      </h1>

      {reports.length === 0 && (
        <p className="text-gray-500">No reports available</p>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((r) => {
          const pieData = {
            labels: ["Completed", "Pending"],
            datasets: [
              {
                data: [r.completedTasks, r.pendingTasks],
                backgroundColor: ["#22c55e", "#e5e7eb"],
                borderWidth: 0,
              },
            ],
          };

          return (
            <div
              key={r.date}
              className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition"
            >
              {/* Date */}
              <h2 className="text-lg font-semibold text-gray-700 mb-4">
                {r.date}
              </h2>

              <div className="flex items-center gap-6">
                {/* Pie Chart */}
                <div className="w-32 h-32">
                  <Pie data={pieData} />
                </div>

                {/* Stats */}
                <div className="space-y-1 text-sm text-gray-600">
                  <p>
                    <span className="font-medium text-gray-800">
                      Total:
                    </span>{" "}
                    {r.totalTasks}
                  </p>
                  <p>
                    <span className="font-medium text-green-600">
                      Completed:
                    </span>{" "}
                    {r.completedTasks}
                  </p>
                  <p>
                    <span className="font-medium text-gray-500">
                      Pending:
                    </span>{" "}
                    {r.pendingTasks}
                  </p>
                  <p>
                    <span className="font-medium text-blue-600">
                      Completion:
                    </span>{" "}
                    {r.completionPercentage}%
                  </p>
                </div>
              </div>

              {/* Summary */}
              <p className="mt-4 text-sm italic text-gray-500">
                {r.summaryText}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
