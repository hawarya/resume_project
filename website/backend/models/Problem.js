const mongoose = require("mongoose");

const ProblemSchema = new mongoose.Schema({
  problemId: { type: Number, required: true, unique: true },

  title: { type: String, required: true },
  description: { type: String, required: true },

  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    required: true
  },

  companies: [String],
  relatedTopics: [String],

  likes: Number,
  acceptanceRate: Number,
  askedByFAANG: Boolean

}, { timestamps: true });

module.exports = mongoose.model("Problem", ProblemSchema);