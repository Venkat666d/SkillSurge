const router = require('express').Router();
const Course = require('../models/Course');

router.get('/', async (_req, res) => {
  const courses = await Course.find().limit(200);
  res.json(courses);
});

module.exports = router;



