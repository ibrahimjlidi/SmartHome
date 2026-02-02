const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  type: { type: String, enum: ['temperature', 'humidity', 'security', 'device'], required: true },
  severity: { type: String, enum: ['info', 'warning', 'critical'], default: 'warning' },
  deviceId: String,
  deviceName: String,
  room: String,
  title: String,
  message: String,
  value: Number,
  threshold: Number,
  status: { type: String, enum: ['active', 'resolved'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
  resolvedAt: Date,
  actionTaken: String
});

module.exports = mongoose.model('Alert', alertSchema);
