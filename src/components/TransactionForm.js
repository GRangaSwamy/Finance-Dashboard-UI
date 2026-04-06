import React, { useState } from "react";
import { useApp } from "../context/AppContext";

const emptyForm = {
  date: "",
  amount: "",
  category: "",
  type: "expense",
};

function TransactionForm({ onClose, existing }) {
  const { addTransaction, updateTransaction } = useApp();
  const [form, setForm] = useState(existing || emptyForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.date || !form.amount || !form.category) {
      setError("Please fill in all fields.");
      return;
    }
    const tx = { ...form, amount: parseFloat(form.amount) };
    if (existing) {
      updateTransaction(tx);
    } else {
      addTransaction(tx);
    }
    onClose();
  }

  return (
    <div
      className="modal d-flex align-items-center justify-content-center"
      style={{ display: "flex", position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1050 }}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        style={{ maxWidth: "420px", width: "100%" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{existing ? "Edit Transaction" : "Add Transaction"}</h5>
            <button className="btn-close" onClick={onClose} />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger py-2 small">{error}</div>}
              <div className="mb-3">
                <label className="form-label small">Date</label>
                <input
                  type="date"
                  name="date"
                  className="form-control form-control-sm"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label small">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  className="form-control form-control-sm"
                  value={form.amount}
                  onChange={handleChange}
                  min="0"
                />
              </div>
              <div className="mb-3">
                <label className="form-label small">Category</label>
                <input
                  type="text"
                  name="category"
                  className="form-control form-control-sm"
                  placeholder="e.g. Food, Rent"
                  value={form.category}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label small">Type</label>
                <select
                  name="type"
                  className="form-select form-select-sm"
                  value={form.type}
                  onChange={handleChange}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">
                {existing ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TransactionForm;
