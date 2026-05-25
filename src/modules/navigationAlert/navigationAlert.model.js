const mongoose = require('mongoose');

const navigationAlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  directionText: { type: String, required: true },
  distance: { type: String },
  eta: { type: String },
  status: { type: String, default: 'Sent' },
}, { timestamps: true });

module.exports = mongoose.model('NavigationAlert', navigationAlertSchema);
