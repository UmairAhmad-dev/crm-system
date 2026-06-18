import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={nav}>
      <div style={{ fontWeight: "bold" }}>CRM System</div>

      <div style={{ display: "flex", gap: "15px" }}>
        <Link to="/dashboard" style={link}>Dashboard</Link>
        <Link to="/leads" style={link}>Leads</Link>
        <Link to="/add-lead" style={link}>Add Lead</Link>

        <button onClick={logout} style={btn}>
          Logout
        </button>
      </div>
    </div>
  );
}

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "10px 20px",
  background: "#1e293b",
  color: "white",
  alignItems: "center",
};

const link = {
  color: "white",
  textDecoration: "none",
};

const btn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "5px 10px",
  cursor: "pointer",
};

export default Navbar;