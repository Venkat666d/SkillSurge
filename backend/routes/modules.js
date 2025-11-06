const router = require('express').Router();
const ModuleModel = require('../models/Module');
const User = require('../models/User');

router.get('/:id', async (req, res) => {
  const mod = await ModuleModel.findById(req.params.id);
  if (!mod) return res.status(404).json({ message: 'Not found' });
  res.json(mod);
});

router.post('/:id/complete', async (req, res) => {
  const userId = req.body.userId;
  if (!userId) return res.status(400).json({ message: 'userId required' });
  const mod = await ModuleModel.findById(req.params.id);
  if (!mod) return res.status(404).json({ message: 'Module not found' });
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  if (!user.completedModules.includes(mod._id)) {
    user.completedModules.push(mod._id);
    user.xp = (user.xp || 0) + (mod.xpReward || 50);
    user.level = Math.floor((user.xp || 0) / 500) + 1;
    await user.save();
  }
  res.json({ ok: true, xp: user.xp, level: user.level });
});

module.exports = router;



