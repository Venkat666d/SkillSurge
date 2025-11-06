const { Schema, model } = require('mongoose');

const badgeSchema = new Schema(
  {
    name: { type: String, required: true },
    icon: String,
    xpValue: { type: Number, default: 50 }
  },
  { timestamps: true }
);

module.exports = model('Badge', badgeSchema);



