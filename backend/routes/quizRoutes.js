const express = require("express");
const router = express.Router();

const {
  getAllQuizzes,
  getQuizById,
  createQuiz
} = require("../controllers/quizController");

const Quiz = require("../models/Quiz");

// GET all quizzes
router.get("/", getAllQuizzes);

// GET single quiz
router.get("/:id", getQuizById);

// CREATE quiz
router.post("/", createQuiz);

// DELETE quiz
router.delete("/:id", async (req, res) => {
  try {
    await Quiz.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Quiz deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;