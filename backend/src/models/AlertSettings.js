const mongoose = require('mongoose');

const alertSettingsSchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true },
  type: String,
  enabled: { type: Boolean, default: true },
  minThreshold: Number,
  maxThreshold: Number,
  notificationEmail: String,
  severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'warning' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AlertSettings', alertSettingsSchema);
