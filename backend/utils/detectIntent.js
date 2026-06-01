function detectIntent(message) {

    const lowerMessage = message.toLowerCase();

    if (
        lowerMessage.includes("email") ||
        lowerMessage.includes("subject") ||
        lowerMessage.includes("dear")
    ) {
        return "email";
    }

    return "chat";
}

module.exports = detectIntent;