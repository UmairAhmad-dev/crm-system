import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Leads({ darkMode }) {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [editLead, setEditLead] = useState(null);

  const navigate = useNavigate();

  const fetchLeads = async () => {
    try {
      const res = await api.get(
        `/leads?search=${search}&status=${status}`
      );
      setLeads(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [search, status]);

  const deleteLead = async (id) => {
    try {
      await api.delete(`/leads/${id}`);
      fetchLeads();
    } catch (err) {
      console.log(err);
    }
  };

  const updateLead = async () => {
    try {
      await api.put(`/leads/${editLead._id}`, editLead);
      setEditLead(null);
      fetchLeads();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={page(darkMode)}>

      {/* HEADER */}
      <div style={header}>
        <h2>Leads Management 📋</h2>

        <button style={addBtn} onClick={() => navigate("/add-lead")}>
          + Add Lead
        </button>
      </div>

      {/* FILTERS */}
      <div style={filters}>
        <input
          placeholder="Search leads..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={input(darkMode)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={input(darkMode)}
        >
          <option value="">All Status</option>
          <option value="New">New</option>
          <option value="Qualified">Qualified</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* TABLE */}
      <div style={tableWrapper(darkMode)}>
        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {leads.length > 0 ? (
              leads.map((lead) => (
                <tr key={lead._id} style={row(darkMode)}>
                  <td>{lead.fullName}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.company}</td>
                  <td>
                    <span style={badge(lead.status)}>
                      {lead.status}
                    </span>
                  </td>
                  <td>
                    <button style={editBtn} onClick={() => setEditLead(lead)}>
                      Edit
                    </button>

                    <button style={deleteBtn} onClick={() => deleteLead(lead._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                  No leads found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {editLead && (
        <div style={overlay}>
          <div style={modal(darkMode)}>
            <h3>Edit Lead ✏️</h3>

            <input
              value={editLead.fullName}
              onChange={(e) =>
                setEditLead({ ...editLead, fullName: e.target.value })
              }
              style={input(darkMode)}
            />

            <input
              value={editLead.email}
              onChange={(e) =>
                setEditLead({ ...editLead, email: e.target.value })
              }
              style={input(darkMode)}
            />

            <input
              value={editLead.phone}
              onChange={(e) =>
                setEditLead({ ...editLead, phone: e.target.value })
              }
              style={input(darkMode)}
            />

            <input
              value={editLead.company}
              onChange={(e) =>
                setEditLead({ ...editLead, company: e.target.value })
              }
              style={input(darkMode)}
            />

            <select
              value={editLead.status}
              onChange={(e) =>
                setEditLead({ ...editLead, status: e.target.value })
              }
              style={input(darkMode)}
            >
              <option value="New">New</option>
              <option value="Qualified">Qualified</option>
              <option value="Closed">Closed</option>
            </select>

            <div style={{ marginTop: "10px" }}>
              <button style={saveBtn} onClick={updateLead}>
                Update
              </button>

              <button style={cancelBtn} onClick={() => setEditLead(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== DARK MODE STYLES ===== */

const page = (dark) => ({
  padding: "25px",
  minHeight: "100vh",
  background: dark ? "#0f172a" : "#f6f7fb",
  color: dark ? "white" : "black",
});

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const addBtn = {
  padding: "8px 14px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const filters = { margin: "20px 0", display: "flex", gap: "10px" };

const input = (dark) => ({
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  outline: "none",
  background: dark ? "#1e293b" : "white",
  color: dark ? "white" : "black",
});

const tableWrapper = (dark) => ({
  background: dark ? "#1e293b" : "white",
  borderRadius: "10px",
  overflow: "hidden",
  boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
});

const table = { width: "100%", borderCollapse: "collapse" };

const row = (dark) => ({
  borderBottom: dark ? "1px solid #334155" : "1px solid #eee",
});

const badge = (status) => ({
  padding: "4px 8px",
  borderRadius: "6px",
  color: "white",
  background:
    status === "New"
      ? "#3b82f6"
      : status === "Qualified"
      ? "#f59e0b"
      : "#10b981",
});

const editBtn = {
  padding: "5px 10px",
  marginRight: "5px",
  background: "#f59e0b",
  border: "none",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer",
};

const deleteBtn = {
  padding: "5px 10px",
  background: "#ef4444",
  border: "none",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer",
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = (dark) => ({
  background: dark ? "#1e293b" : "white",
  color: dark ? "white" : "black",
  padding: "20px",
  borderRadius: "10px",
  width: "320px",
});

const saveBtn = {
  padding: "8px 12px",
  background: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

const cancelBtn = {
  padding: "8px 12px",
  marginLeft: "10px",
  background: "#6b7280",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Leads;