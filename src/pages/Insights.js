import React from "react";
import { useApp } from "../context/AppContext";

function Insights() {
  const { transactions } = useApp();

  const expenseTxs = transactions.filter((t) => t.type === "expense");
  // const incomeTxs = transactions.filter((t) => t.type === "income");

  const expenseMap = {};
  expenseTxs.forEach((t) => {
    expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
  });

  const topCategoryData = Object.entries(expenseMap).sort((a, b) => b[1] - a[1])[0];
  const totalExpenses = expenseTxs.reduce((s, t) => s + t.amount, 0);

  const monthMap = {};
  transactions.forEach((tx) => {
    const m = tx.date.substring(0, 7);
    if (!monthMap[m]) monthMap[m] = { income: 0, expense: 0 };
    if (tx.type === "income") monthMap[m].income += tx.amount;
    else monthMap[m].expense += tx.amount;
  });

  const sortedMonths = Object.keys(monthMap).sort((a, b) => b.localeCompare(a));

  return (
    <div>
      <h5 className="mb-4 fw-semibold">Insights</h5>

      <div className="row">
        <div className="col-12 col-md-6 mb-4">
          <div className="card h-100 p-4 border-0 shadow-sm text-center">
            <h6 className="text-muted small mb-3">Highest Spending Category</h6>
            {topCategoryData ? (
              <>
                <div className="display-6 fw-bold text-primary mb-2">{topCategoryData[0]}</div>
                <div className="fs-5 text-secondary">₹{topCategoryData[1].toLocaleString()}</div>
                <p className="mt-3 text-muted small">
                  This category accounts for {((topCategoryData[1] / totalExpenses) * 100).toFixed(1)}% of your total spending.
                </p>
              </>
            ) : (
              <p className="text-muted">No spending records found.</p>
            )}
          </div>
        </div>

        <div className="col-12 col-md-6 mb-4">
          <div className="card h-100 p-3 border-0 shadow-sm">
            <h6 className="text-muted small mb-3 text-center">Monthly Summary</h6>
            <div className="table-responsive">
              <table className="table table-sm table-borderless mb-0">
                <thead>
                  <tr className="text-muted small border-bottom">
                    <th>Month</th>
                    <th className="text-end">Income</th>
                    <th className="text-end">Expense</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMonths.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="text-center py-4 text-muted small">No data.</td>
                    </tr>
                  ) : (
                    sortedMonths.map((m) => (
                      <tr key={m} className="small">
                        <td className="py-2">{m}</td>
                        <td className="text-end text-success py-2 fw-bold">₹{monthMap[m].income.toLocaleString()}</td>
                        <td className="text-end text-danger py-2 fw-bold">₹{monthMap[m].expense.toLocaleString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="alert alert-info border-0 shadow-sm p-4">
        <h6 className="fw-bold mb-2">💡 Quick Insights</h6>
        <ul className="mb-0 ps-3 small">
          <li className="mb-2">Your highest source of income has consistently been from Salary or Freelance work.</li>
          {topCategoryData && (
            <li>
              Try to reduce spending on <strong>{topCategoryData[0]}</strong> to improve your monthly savings. Even a 
              10% reduction could save you ₹{(topCategoryData[1] * 0.1).toFixed(0)}.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Insights;
