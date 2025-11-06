const router = require('express').Router();
const Certificate = require('../models/Certificate');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

router.post('/create-cert', async (req, res) => {
  const { userId, name } = req.body;
  if (!userId || !name) return res.status(400).json({ message: 'Missing fields' });
  const token = jwt.sign({ sub: userId, name }, process.env.CERT_SIGNING_KEY || 'cert_dev', { expiresIn: '365d' });
  const pdfURL = `https://example.com/cert/${userId}.pdf`; // placeholder
  const cert = await Certificate.create({ token, pdfURL, verified: true, issuedAt: new Date() });
  res.status(201).json({ token: cert.token, pdfURL: cert.pdfURL });
});

router.get('/verify', async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).json({ message: 'token required' });
    const payload = jwt.verify(token, process.env.CERT_SIGNING_KEY || 'cert_dev');
    const cert = await Certificate.findOne({ token });
    if (!cert) return res.status(404).json({ message: 'Not found' });
    res.json({ valid: true, subject: payload.sub, name: payload.name, issuedAt: cert.issuedAt, pdfURL: cert.pdfURL });
  } catch (e) {
    res.status(400).json({ valid: false });
  }
});

router.get('/leaderboard', async (_req, res) => {
  const leaders = await User.find().select('name xp level').sort({ xp: -1 }).limit(20);
  res.json({ leaders });
});

// Award XP/badge after game win
router.post('/award', async (req, res) => {
  try {
    const { userId, xp = 50, badge } = req.body;
    if (!userId) return res.status(400).json({ message: 'userId required' });
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.xp = (user.xp || 0) + Number(xp);
    user.level = Math.floor((user.xp || 0) / 500) + 1;
    if (badge && !user.badges.includes(badge)) user.badges.push(badge);
    await user.save();
    res.json({ xp: user.xp, level: user.level, badges: user.badges });
  } catch (e) {
    res.status(500).json({ message: 'award failed' });
  }
});

module.exports = router;



