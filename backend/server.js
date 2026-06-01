const express = require("express");
const cors = require("cors");
const axios = require("axios");

const detectIntent = require("./utils/detectIntent");
const extractDetails = require("./services/extractDetails");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Communication Agent Running");
});

app.post("/generate", async (req, res) => {

    try {

        const { message } = req.body;

        // Detect intent
        const intent = detectIntent(message);

        // Extract details
        const extractedDetails = await extractDetails(message);

        // Generate draft
        const response = await axios.post(
            "http://localhost:11434/api/generate",
            {
                model: "llama3",
                prompt: message,
                stream: false
            }
        );

        // Approval metadata
        const metadata = {
            approvalRequired: true,
            status: "Pending Approval",
            channel: intent,
            autoSendEnabled: false
        };

        // Final response
        res.json({
            intent,
            extractedDetails,
            draft: response.data.response,
            metadata
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to generate draft"
        });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});