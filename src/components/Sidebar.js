import React from "react";

const navItems = [
  { key: "dashboard", label: "📊 Dashboard" },
  { key: "transactions", label: "📋 Transactions" },
  { key: "insights", label: "💡 Insights" },
];

function Sidebar({ activePage, setActivePage, sidebarOpen, setSidebarOpen }) {
  return (
    <>
      <div
        className={`sidebar ${sidebarOpen ? "" : "sidebar-collapsed"}`}
      >
        <ul className="nav flex-column p-3 gap-2">
          {navItems.map((item) => (
            <li key={item.key} className="nav-item">
              <button
                className={`btn w-100 text-start py-2 px-3 border-0 rounded-3 ${
                  activePage === item.key
                    ? "btn-primary shadow-sm"
                    : "btn-dark bg-transparent text-secondary"
                }`}
                style={{ fontWeight: activePage === item.key ? 600 : 400 }}
                onClick={() => {
                  setActivePage(item.key);
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {sidebarOpen && (
        <div
          className="d-md-none"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.3)",
            zIndex: 900,
          }}
        />
      )}
    </>
  );
}

export default Sidebar;
