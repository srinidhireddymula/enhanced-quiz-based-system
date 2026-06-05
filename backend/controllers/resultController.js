const Result = require("../models/Result");

// SAVE RESULT
exports.createResult = async (req, res) => {

  try {

    const {
      userName,
      quizId,
      quizTitle,
      score,
      totalQuestions,
      correctCount,
      timeTaken,
      category
    } = req.body;

    // SPACED REPETITION
    const needsRevision = score < 70;

    const result = await Result.create({
      userName,
      quizId,
      quizTitle,
      score,
      totalQuestions,
      correctCount,
      timeTaken,
      category,
      needsRevision,
      weakTopic: needsRevision ? category : null
    });

    res.status(201).json({
      success: true,
      message: "Quiz graded and saved to MongoDB successfully!",
      data: result
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error saving result"
    });

  }

};

// GET RESULTS
exports.getResults = async (req, res) => {

  try {

    const filter = req.query.userName ? { userName: req.query.userName } : {};
    const results = await Result.find(filter).lean();

    const cleanedResults = results.map(result => ({

      _id: result._id,

      userName: result.userName || "Unknown",

      quizId: result.quizId || "Unknown",

      quizTitle: result.quizTitle || "Untitled Quiz",

      score: result.score || 0,

      totalQuestions: result.totalQuestions || 0,

      correctCount: result.correctCount || 0,

      timeTaken: result.timeTaken || 0,

      category: result.category || "General",

      needsRevision: result.needsRevision || false,

      weakTopic: result.weakTopic || null,

      date: result.date || "N/A"

    }));

    res.status(200).json({
      success: true,
      message: "Results history retrieved successfully",
      data: cleanedResults
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error retrieving result data from database."
    });

  }

};
  

// GET REVISION RECOMMENDATIONS
exports.getRevisionRecommendations = async (req, res) => {

  try {

    const filter = { needsRevision: true };
    if (req.query.userName) {
      filter.userName = req.query.userName;
    }
    const recommendations = await Result.find(filter);

    res.status(200).json({
      success: true,
      message: "Revision recommendations fetched successfully",
      data: recommendations
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Error fetching recommendations"
    });

  }

};
// GET ANALYTICS
// GET ANALYTICS
exports.getAnalytics = async (req, res) => {

  try {

    const filter = req.query.userName ? { userName: req.query.userName } : {};
    const results = await Result.find(filter).sort({ createdAt: -1 });

    const totalQuizzes = results.length;

    const averageScore =
      totalQuizzes > 0
        ? (
            results.reduce((sum, r) => sum + r.score, 0) /
            totalQuizzes
          ).toFixed(2)
        : 0;

    const scores = results.map(r => r.score);

    const bestScore =
      scores.length > 0 ? Math.max(...scores) : 0;

    const worstScore =
      scores.length > 0 ? Math.min(...scores) : 0;

    const totalTime =
      results.reduce((sum, r) => sum + (r.timeTaken || 0), 0);

    res.status(200).json({
      success: true,
      message: "Analytics fetched successfully",
      data: {
        totalQuizzes,
        averageScore,
        bestScore,
        worstScore,
        totalTime,
        history: results
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Database connection failed. Unable to fetch analytics."
    });

  }

};

// GET SINGLE RESULT BY ID
exports.getResultById = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Attempt result not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Result attempt retrieved successfully",
      data: result
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching result by ID"
    });
  }
};