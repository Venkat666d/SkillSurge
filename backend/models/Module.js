const { Schema, model } = require('mongoose');

const lectureSchema = new Schema(
  {
    title: String,
    summary: String,
    resources: [{ type: { type: String }, url: String, label: String }]
  },
  { _id: false }
);

const quizSchema = new Schema(
  {
    question: String,
    options: [String],
    correctIndex: Number,
    explanation: String
  },
  { _id: false }
);

const projectSchema = new Schema(
  {
    title: String,
    brief: String,
    acceptanceCriteria: [String],
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'] }
  },
  { _id: false }
);

const moduleSchema = new Schema(
  {
    subjectId: String,
    slug: String,
    title: String,
    description: String,
    outcomes: [String],
    xpReward: { type: Number, default: 50 },
    lectures: [lectureSchema],
    quizzes: [quizSchema],
    projects: [projectSchema],
    embeddingSourceText: String
  },
  { timestamps: true }
);

module.exports = model('Module', moduleSchema);



