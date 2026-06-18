const Lead = require("../models/Lead");

// CREATE
const createLead = async (req, res) => {
  try {
    console.log("🔥 CREATE LEAD HIT");
    console.log("BODY:", req.body);

    const lead = await Lead.create(req.body);

    console.log("✅ SAVED SUCCESSFULLY:", lead);

    return res.status(201).json(lead);
  } catch (err) {
    console.log("❌ FULL ERROR:", err);

    return res.status(500).json({
      message: err.message,
      error: err,
    });
  }
};
// GET ALL (SEARCH + FILTER)
const getLeads = async (req, res) => {
  try {
    const { search, status } = req.query;

    let query = {};

    if (search) {
      query.fullName = { $regex: search, $options: "i" };
    }

    if (status) {
      query.status = status;
    }

    const leads = await Lead.find(query).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ONE
const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: "Not found" });

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
const deleteLead = async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// STATS (DASHBOARD)
const getLeadStats = async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: "New" });
    const qualified = await Lead.countDocuments({ status: "Qualified" });
    const closed = await Lead.countDocuments({ status: "Closed" });

    res.json({
      total,
      new: newLeads,
      qualified,
      closed,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  getLeadStats,
};