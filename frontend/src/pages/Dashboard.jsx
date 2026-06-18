import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    new: 0,
    qualified: 0,
    closed: 0,
  });

  const fetchStats = async () => {
    try {
      const res = await api.get("/leads/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>CRM Dashboard 📊</h2>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        
        <div style={cardStyle}>
          <h3>Total Leads</h3>
          <p>{stats.total}</p>
        </div>

        <div style={cardStyle}>
          <h3>New Leads</h3>
          <p>{stats.new}</p>
        </div>

        <div style={cardStyle}>
          <h3>Qualified</h3>
          <p>{stats.qualified}</p>
        </div>

        <div style={cardStyle}>
          <h3>Closed</h3>
          <p>{stats.closed}</p>
        </div>

      </div>
    </div>
  );
}

const cardStyle = {
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "10px",
  width: "150px",
  textAlign: "center",
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};

export default Dashboard;