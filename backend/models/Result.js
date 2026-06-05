const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({

  userName: {
    type: String,
    required: true
  },

  quizId: {
    type: String,
    required: true
  },

  quizTitle: {
    type: String,
    required: true
  },

  score: {
    type: Number,
    required: true
  },

  totalQuestions: {
    type: Number,
    required: true
  },

  correctCount: {
    type: Number,
    default: 0
  },

  timeTaken: {
    type: Number,
    default: 0
  },

  category: {
    type: String
  },

  date: {
    type: String,
    default: () => new Date().toISOString().split("T")[0]
  },

  // NEW FEATURE
  needsRevision: {
    type: Boolean,
    default: false
  },

  weakTopic: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model("Result", resultSchema);