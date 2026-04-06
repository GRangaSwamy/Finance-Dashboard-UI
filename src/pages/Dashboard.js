import React from "react";
import { useApp } from "../context/AppContext";
import SummaryCard from "../components/SummaryCard";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

function Dashboard() {
  const { transactions } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

  let running = 0;
  const lineLabels = sorted.map((t) => t.date);
  const lineData = sorted.map((t) => {
    running += t.type === "income" ? t.amount : -t.amount;
    return running;
  });

  const expenseMap = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    });

  const pieLabels = Object.keys(expenseMap);
  const pieData = Object.values(expenseMap);
  const pieColors = ["#4e73df", "#1cc88a", "#36b9cc", "#f6c23e", "#e74a3b", "#858796"];

  return (
    <div>
      <h5 className="mb-4 fw-semibold">Dashboard</h5>

      <div className="row">
        <SummaryCard title="Total Balance" value={balance} icon="💳" color="#4e73df" />
        <SummaryCard title="Total Income" value={income} icon="📈" color="#1cc88a" />
        <SummaryCard title="Total Expenses" value={expenses} icon="📉" color="#e74a3b" />
      </div>

      <div className="row mt-3">
        <div className="col-12 col-md-7">
          <div className="card p-3">
            <h6 className="text-secondary small mb-3">Balance History</h6>
            <div className="chart-container">
              {sorted.length === 0 ? (
                <p className="text-muted small">No data to display.</p>
              ) : (
                <Line
                  data={{
                    labels: lineLabels,
                    datasets: [
                      {
                        label: "Balance (₹)",
                        data: lineData,
                        borderColor: "#4e73df",
                        backgroundColor: "rgba(78,115,223,0.1)",
                        tension: 0.3,
                        fill: true,
                        pointRadius: 4,
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    responsive: true,
                    plugins: { legend: { display: false } },
                    scales: {
                      x: { ticks: { maxTicksLimit: 6 }, grid: { display: false } },
                      y: { grid: { borderDash: [5, 5] } },
                    },
                  }}
                />
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-md-5">
          <div className="card p-3">
            <h6 className="text-secondary small mb-3">Spending Mix</h6>
            <div className="chart-container">
              {pieLabels.length === 0 ? (
                <p className="text-muted small">No expense data.</p>
              ) : (
                <Pie
                  data={{
                    labels: pieLabels,
                    datasets: [
                      {
                        data: pieData,
                        backgroundColor: pieColors.slice(0, pieLabels.length),
                        borderWidth: 2,
                        borderColor: "#fff",
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    responsive: true,
                    plugins: { legend: { position: "bottom", labels: { boxWidth: 10 } } },
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
