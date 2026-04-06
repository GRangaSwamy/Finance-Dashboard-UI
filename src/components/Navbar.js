import React from "react";
import { useApp } from "../context/AppContext";

function Navbar({ sidebarOpen, setSidebarOpen }) {
  const { role, setRole } = useApp();

  return (
    <nav className="navbar navbar-dark bg-dark px-3 d-flex align-items-center justify-content-between sticky-top" style={{ height: "56px" }}>
      <div className="d-flex align-items-center gap-3">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <span className="navbar-brand mb-0 fw-bold fs-5">MoneyFlow</span>
      </div>
      <div className="d-flex align-items-center gap-3">
        <select
          className="form-select form-select-sm"
          style={{ width: "110px" }}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </nav>
  );
}

export default Navbar;
