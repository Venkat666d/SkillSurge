const { Schema, model } = require('mongoose');

const certificateSchema = new Schema(
  {
    token: { type: String, required: true, unique: true },
    pdfURL: { type: String, required: true },
    verified: { type: Boolean, default: false },
    issuedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = model('Certificate', certificateSchema);



