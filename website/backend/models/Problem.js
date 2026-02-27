const mongoose = require("mongoose");

const ProblemSchema = new mongoose.Schema({
  title: String,
  description: String,
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"]
  },
  constraints: String,
  examples: [
    {
      input: String,
      output: String
    }
  ]
});

module.exports = mongoose.model("Problem", ProblemSchema);