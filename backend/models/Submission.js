const { Schema, model } = require('mongoose');

const submissionSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: 'Module', required: true },
    code: { type: String, default: '' },
    testsPassed: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = model('Submission', submissionSchema);



