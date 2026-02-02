const mongoose = require('mongoose');

const automationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  enabled: { type: Boolean, default: true },
  trigger: {
    type: { type: String, enum: ['time', 'device_state', 'sensor_value', 'schedule'] },
    condition: mongoose.Schema.Types.Mixed
  },
  actions: [{
    deviceId: String,
    action: String,
    params: mongoose.Schema.Types.Mixed
  }],
  lastTriggered: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Automation', automationSchema);
