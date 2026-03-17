const axios = require("axios");

const JUDGE0_URL = process.env.JUDGE0_URL;

const executeCode = async (code, languageId) => {
  try {
    const response = await axios.post(
      JUDGE0_URL,
      {
        source_code: code,
        language_id: languageId
      },
      {
        headers: { "Content-Type": "application/json" }
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

module.exports = { executeCode };