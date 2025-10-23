const express = require("express");
const path = require("path");

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, "../public")));

// In-memory database
let trees = [];

// --- API routes using express.Router ---
const treeRouter = express.Router();

// GET all trees
treeRouter.get("/", (req, res) => {
  res.json(trees);
});

// POST add a tree
treeRouter.post("/add", (req, res) => {
  const tree = req.body;
  tree.id = trees.length + 1;
  trees.push(tree);
  console.log("Tree added:", tree);
  res.json({ message: "Tree added successfully!", tree });
});

// Mount router at /api/trees
app.use("/api/trees", treeRouter);

// Serve index.html at root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
