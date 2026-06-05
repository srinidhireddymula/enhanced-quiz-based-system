const express = require("express");

const router = express.Router();

const {
  createResult,
  getResults,
  getRevisionRecommendations,
  getAnalytics,
  getResultById
} = require("../controllers/resultController");

// SAVE RESULT
router.post("/", createResult);

// GET ANALYTICS
router.get("/analytics", getAnalytics);

// GET REVISION RECOMMENDATIONS
router.get("/revision", getRevisionRecommendations);

// GET SINGLE RESULT BY ID
router.get("/:id", getResultById);

// GET ALL RESULTS
router.get("/", getResults);

module.exports = router;