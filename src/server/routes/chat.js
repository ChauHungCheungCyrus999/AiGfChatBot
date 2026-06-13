const express = require('express');
const router = express.Router();
const AiClient = require('../services/aiClient');

const aiClient = new AiClient();

router.post('/message', async (req, res) => {
    const userMessage = req.body.message;
    try {
        const aiResponse = await aiClient.sendMessage(userMessage);
        res.json({ response: aiResponse });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;