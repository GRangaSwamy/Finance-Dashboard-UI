import React from "react";

function SummaryCard({ title, value, icon, color }) {
  return (
    <div className="col-12 col-sm-6 col-md-4 mb-3">
      <div
        className="card h-100"
        style={{
          borderLeft: `4px solid ${color}`,
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
          cursor: "default",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "";
        }}
      >
        <div className="card-body d-flex align-items-center gap-3">
          <div style={{ fontSize: "2rem" }}>{icon}</div>
          <div>
            <p className="text-muted mb-1 small">{title}</p>
            <h5 className="mb-0 fw-bold">₹{value.toLocaleString()}</h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;
