const router = require('express').Router();
const { embedText } = require('../lib/embeddingClient');
const { querySimilar } = require('../lib/vectorClient');
const { chatComplete } = require('../lib/llmClient');

router.post('/chat', async (req, res) => {
  try {
    const { userId, moduleId, question, mode } = req.body;
    if (!userId || !question) return res.status(400).json({ message: 'Missing fields' });

    // RAG: get context for module
    const qEmb = await embedText(question);
    const topDocs = await querySimilar(moduleId, qEmb, 5);
    const system = `You are SkillBot, a helpful tutor. Mode: ${mode || 'help'}. Use provided context. Avoid unsafe content.`;
    const response = await chatComplete(system, question, topDocs);
    res.json({ answer: response, contextUsed: topDocs });
  } catch (e) {
    res.status(500).json({ message: 'AI service error' });
  }
});

module.exports = router;



