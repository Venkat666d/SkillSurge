/*
  Seed script placeholder. Populates minimal data and test users.
*/
const mongoose = require('mongoose');
const User = require('../models/User');
const Course = require('../models/Course');
require('dotenv').config();

async function run() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/skillsurge';
  await mongoose.connect(mongoUri, { dbName: 'skillsurge' });

  await User.deleteMany({ email: { $in: ['admin@skillsurge.dev', 'student@skillsurge.dev'] } });
  await User.create([
    { name: 'Admin', email: 'admin@skillsurge.dev', passwordHash: '$2a$10$1b6gZXm6P4YV5I3qz9vZfO7dO0o7Jr5pWJwZbHkb7v2j0EoG8lY1K', role: 'admin' },
    { name: 'Student', email: 'student@skillsurge.dev', passwordHash: '$2a$10$1b6gZXm6P4YV5I3qz9vZfO7dO0o7Jr5pWJwZbHkb7v2j0EoG8lY1K', role: 'student' }
  ]);

  await Course.create({ branch: 'CSE', semester: 1, subjects: [{ id: 'CSE_S1_pf', slug: 'programming-fundamentals', name: 'Programming Fundamentals' }] });

  console.log('Seeded minimal users and course.');
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});



