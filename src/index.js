require('dotenv').config();
const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.post('/api/summarize', async (req, res) => {
    try {
        const { text } = req.body;
        
        if (!text || text.length < 50) {
            return res.status(400).json({ error: 'Text too short' });
        }
        
        const safeText = text.substring(0, 10000); // safety cap

        const tldrPrompt = `Write a 1-sentence TL;DR for this text:\n\n${safeText}`;
        const bulletPrompt = `Extract the key facts from this text into a concise bulleted list:\n\n${safeText}`;
        const eli5Prompt = `Explain the core concept of this text to a 5-year-old:\n\n${safeText}`;

        // Concurrent API requests
        const [tldrRes, bulletRes, eli5Res] = await Promise.all([
            openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages: [{role: 'user', content: tldrPrompt}] }),
            openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages: [{role: 'user', content: bulletPrompt}] }),
            openai.chat.completions.create({ model: 'gpt-3.5-turbo', messages: [{role: 'user', content: eli5Prompt}] })
        ]);

        res.json({
            tldr: tldrRes.choices[0].message.content,
            bullets: bulletRes.choices[0].message.content,
            eli5: eli5Res.choices[0].message.content
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to summarize text' });
    }
});

app.listen(PORT, () => {
    console.log(`Text Summarizer API running on port ${PORT}`);
});
