import React from "react";
import "./SalesDashboard.css";

const SalesDashboard: React.FC = () => {
  return (
    <div className="sales-db">
      <h2 className="sales-head">💰 Q3 Sales Dashboard</h2>
      <p className="sales-message">
        This component is loaded remotely from the
        <strong> remote-sales </strong>
        microfrontend running on port 3001.
      </p>
      <div className="dboard">
        <div className="dboard-item">
          <h4>Total Revenue</h4>
          <p className="sales-number">$1.5M</p>
        </div>
        <div className="dboard-item">
          <h4>Active Deals</h4>
          <p className="sales-number">42</p>
        </div>
      </div>
    </div>
  );
};

export default SalesDashboard;
