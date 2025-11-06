const router = require('express').Router();
const Submission = require('../models/Submission');

router.post('/submit', async (req, res) => {
  const { userId, moduleId, answers } = req.body;
  if (!userId || !moduleId || !Array.isArray(answers)) return res.status(400).json({ message: 'Invalid payload' });
  const sub = await Submission.create({ userId, moduleId, code: '', testsPassed: answers.length });
  res.status(201).json({ id: sub._id });
});

module.exports = router;



