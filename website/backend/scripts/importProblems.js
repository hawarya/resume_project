const mongoose = require("mongoose");
const dotenv = require("dotenv");
const fs = require("fs");
const csv = require("csv-parser");
const Problem = require("../models/Problem");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const results = [];

fs.createReadStream("datasets/problems.csv")
  .pipe(csv())
  .on("data", (row) => {
    results.push({
      problemId: row.id,
      title: row.title,
      description: row.description,
      difficulty: capitalize(row.difficulty),

      companies: row.companies ? row.companies.split(",") : [],
      relatedTopics: row.related_topics ? row.related_topics.split(",") : [],

      likes: Number(row.likes) || 0,
      acceptanceRate: Number(row.acceptance_rate) || 0,
      askedByFAANG: row.asked_by_faang === "True"
    });
  })
  .on("end", async () => {
    try {
      await Problem.deleteMany();
      await Problem.insertMany(results);

      console.log("CSV Problems Imported Successfully");
      process.exit();
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  });

function capitalize(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}