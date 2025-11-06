const router = require('express').Router();
const User = require('../models/User');

router.get('/', async (_req, res) => {
  const users = await User.find().select('-passwordHash').limit(50);
  res.json(users);
});

module.exports = router;



