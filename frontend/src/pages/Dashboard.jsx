import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard({ darkMode }) {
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
    <div style={container(darkMode)}>
      <h2 style={title}>CRM Dashboard 📊</h2>

      <div style={grid}>
        <Card title="Total Leads" value={stats.total} color="#4f46e5" darkMode={darkMode} />
        <Card title="New Leads" value={stats.new} color="#10b981" darkMode={darkMode} />
        <Card title="Qualified" value={stats.qualified} color="#f59e0b" darkMode={darkMode} />
        <Card title="Closed" value={stats.closed} color="#ef4444" darkMode={darkMode} />
      </div>
    </div>
  );
}

/* Card */
function Card({ title, value, color, darkMode }) {
  return (
    <div style={{ ...card(darkMode), borderTop: `4px solid ${color}` }}>
      <h3 style={cardTitle(darkMode)}>{title}</h3>
      <p style={cardValue(darkMode)}>{value}</p>
    </div>
  );
}

/* ===== STYLES ===== */

const container = (dark) => ({
  padding: "30px",
  minHeight: "100vh",
  background: dark ? "#0f172a" : "#f9fafb",
  color: dark ? "white" : "black",
});

const title = {
  fontSize: "24px",
  fontWeight: "bold",
  marginBottom: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "20px",
};

const card = (dark) => ({
  background: dark ? "#1e293b" : "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  cursor: "pointer",
});

const cardTitle = (dark) => ({
  fontSize: "14px",
  color: dark ? "#cbd5e1" : "#6b7280",
  marginBottom: "10px",
});

const cardValue = (dark) => ({
  fontSize: "26px",
  fontWeight: "bold",
  color: dark ? "white" : "black",
});

export default Dashboard;