const router = require('express').Router();

router.get('/search', async (req, res) => {
  // placeholder response; integrate YouTube API later
  const q = req.query.q || '';
  res.json({ query: q, results: [] });
});

module.exports = router;



