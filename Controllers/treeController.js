const db = require("../models/db");

// Add tree
exports.addTree = (req, res) => {
  const { user_id, species, date_planted } = req.body;
  const sql = "INSERT INTO trees (user_id, species, date_planted) VALUES (?, ?, ?)";
  db.run(sql, [user_id, species, date_planted], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Tree added successfully!", id: this.lastID });
  });
};

// Get total trees
exports.getTotalTrees = (req, res) => {
  const sql = "SELECT COUNT(*) AS total FROM trees";
  db.get(sql, [], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ total: row.total });
  });
};
