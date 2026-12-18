const express = require("express");
const router = express.Router();

const protect = require("../middleware/auth");
const { breakdownTask } = require("../controllers/aiController");

router.post("/breakdown", protect, breakdownTask);

module.exports = router;