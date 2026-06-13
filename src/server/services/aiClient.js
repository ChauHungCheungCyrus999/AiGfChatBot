const fs = require('fs');
const path = require('path');

class AiClient {
    constructor() {
        this.apiKey = process.env.LLM_API_KEY || process.env.API_KEY;
        this.apiUrl = process.env.LLM_API_URL || process.env.AI_SERVICE_URL;
        this.model = process.env.LLM_MODEL || 'gpt-4o-mini';
        this.systemPrompt = fs.readFileSync(
            path.join(__dirname, '../../public/gf-prompt.txt'), 'utf-8'
        );
    }

    async sendMessage(message) {
        if (!this.apiKey) {
            throw new Error('Missing API key. Set LLM_API_KEY in .env');
        }

        if (!this.apiUrl) {
            throw new Error('Missing AI URL. Set LLM_API_URL in .env');
        }

        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: this.model,
                messages: [
                    { role: 'system', content: this.systemPrompt },
                    { role: 'user', content: message }
                ]
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Error sending message to AI service: ${response.status} ${errorText}`);
        }

        const data = await response.json();
        return data?.choices?.[0]?.message?.content || data?.response || '';
    }
}

module.exports = AiClient;