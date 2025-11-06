const router = require('express').Router();

router.get('/:branch', async (req, res) => {
  const branch = (req.params.branch || '').toUpperCase();
  res.json({ branch, game: 'placeholder', config: {} });
});

module.exports = router;



