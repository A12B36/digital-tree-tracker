const express = require("express");
const router = express.Router();
const { addTree, getTotalTrees } = require("../controllers/treeController");

router.post("/add", addTree);
router.get("/total", getTotalTrees);

module.exports = router;
