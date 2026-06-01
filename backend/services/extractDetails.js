const axios = require("axios");

async function extractDetails(message) {

    const prompt = `
Extract the following details from this message:

1. recipient
2. tone
3. objective
4. constraints

Message:
"${message}"

Return ONLY valid JSON.

Example:
{
  "recipient": "manager",
  "tone": "formal",
  "objective": "request leave",
  "constraints": "2 days"
}
`;

    const response = await axios.post(
        "http://localhost:11434/api/generate",
        {
            model: "llama3",
            prompt: prompt,
            stream: false
        }
    );

    return response.data.response;
}

module.exports = extractDetails;