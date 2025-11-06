const router = require('express').Router();

router.get('/student/:id', async (_req, res) => {
  res.json({
    labels: ['Day 1', 'Day 2', 'Day 3'],
    series: [
      { key: 'XP', values: [10, 50, 90] },
      { key: 'Modules', values: [0, 1, 2] }
    ]
  });
});

module.exports = router;



