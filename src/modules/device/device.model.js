const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  status: { type: String, enum: ['connected', 'disconnected'], default: 'disconnected' },
}, { timestamps: true });

module.exports = mongoose.model('Device', deviceSchema);
