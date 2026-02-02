const mongoose = require('mongoose');

const deviceHistorySchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  deviceName: String,
  previousState: mongoose.Schema.Types.Mixed,
  newState: mongoose.Schema.Types.Mixed,
  action: String,
  timestamp: { type: Date, default: Date.now, index: true },
  energy: Number // Energy consumed in Wh
});

module.exports = mongoose.model('DeviceHistory', deviceHistorySchema);
