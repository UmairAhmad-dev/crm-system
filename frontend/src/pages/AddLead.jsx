import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddLead() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/leads", form);
      alert("Lead created successfully 🚀");
      navigate("/leads");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Lead ➕</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="company"
          placeholder="Company"
          onChange={handleChange}
        />
        <br /><br />

        <select name="status" onChange={handleChange}>
          <option value="New">New</option>
          <option value="Qualified">Qualified</option>
          <option value="Closed">Closed</option>
        </select>

        <br /><br />

        <button type="submit">Create Lead</button>
      </form>
    </div>
  );
}

export default AddLead;