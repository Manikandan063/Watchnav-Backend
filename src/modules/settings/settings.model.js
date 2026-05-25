const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  vibration: { type: Boolean, default: true },
  autoSend: { type: Boolean, default: true },
  theme: { type: String, default: 'dark' },
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
