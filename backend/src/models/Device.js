const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  id: { type: String, unique: true, required: true },
  name: String,
  type: { type: String, enum: ['light', 'plug', 'temperature', 'humidity', 'door', 'camera'], required: true },
  state: String,
  brightness: Number,
  value: Number,
  power: Number,
  location: String,
  lastUpdated: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Device', deviceSchema);
