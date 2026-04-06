import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import TransactionForm from "../components/TransactionForm";

function Transactions() {
  const { transactions, role } = useApp();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortKey, setSortKey] = useState("date");
  const [showForm, setShowForm] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  const filtered = transactions
    .filter((tx) => {
      const matchesSearch = tx.category.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === "all" || tx.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortKey === "date") return new Date(b.date) - new Date(a.date);
      if (sortKey === "amount") return b.amount - a.amount;
      return 0;
    });

  function handleEdit(tx) {
    setEditingTx(tx);
    setShowForm(true);
  }

  function handleCloseForm() {
    setEditingTx(null);
    setShowForm(false);
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0 fw-semibold">Transactions</h5>
        {role === "admin" && (
          <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>
            + Add Transaction
          </button>
        )}
      </div>

      <div className="card p-3 mb-4">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-6 col-md-4">
            <select
              className="form-select form-select-sm"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="col-6 col-md-4">
            <select
              className="form-select form-select-sm"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value)}
            >
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th className="small border-0 px-3">Date</th>
                <th className="small border-0 px-3">Category</th>
                <th className="small border-0 px-3">Type</th>
                <th className="small border-0 px-3 text-end">Amount</th>
                {role === "admin" && <th className="small border-0 px-3 text-center">Action</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={role === "admin" ? 5 : 4} className="text-center py-4 text-muted small">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-3 small">{tx.date}</td>
                    <td className="px-3 small">{tx.category}</td>
                    <td className="px-3">
                      <span className={`badge ${tx.type === "income" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"} border-0 small`} style={{ fontWeight: 500 }}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`px-3 text-end small fw-bold ${tx.type === "income" ? "text-success" : "text-danger"}`}>
                      {tx.type === "income" ? "+" : "-"}₹{tx.amount.toLocaleString()}
                    </td>
                    {role === "admin" && (
                      <td className="px-3 text-center">
                        <button className="btn btn-outline-secondary btn-sm py-0 px-2" onClick={() => handleEdit(tx)}>
                          Edit
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && <TransactionForm onClose={handleCloseForm} existing={editingTx} />}
    </div>
  );
}

export default Transactions;
