const { Schema, model } = require('mongoose');

const courseSchema = new Schema(
  {
    branch: { type: String, required: true },
    semester: { type: Number, required: true },
    subjects: [{ id: String, slug: String, name: String }]
  },
  { timestamps: true }
);

module.exports = model('Course', courseSchema);



