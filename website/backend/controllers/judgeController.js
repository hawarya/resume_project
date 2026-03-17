const { executeCode } = require("../utils/judge0Service");

const runCode = async (req, res) => {
  try {
    const { code, languageId } = req.body;

    const result = await executeCode(code, languageId);

    res.json(result);
  } catch (error) {
    res.status(500).json({ error });
  }
};

module.exports = { runCode };