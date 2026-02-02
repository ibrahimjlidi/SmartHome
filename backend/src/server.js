const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Device = require('./models/Device');
const DeviceHistory = require('./models/DeviceHistory');
const Automation = require('./models/Automation');
const Alert = require('./models/Alert');
const AlertSettings = require('./models/AlertSettings');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/smart-home';
mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB error:', err.message));

// In-memory device store (for demo, will sync with MongoDB)
const devices = {
  'light_living_room': { id: 'light_living_room', name: 'Living Room Light', type: 'light', state: 'OFF', brightness: 100, room: 'Living Room', power: 0 },
  'light_bedroom': { id: 'light_bedroom', name: 'Bedroom Light', type: 'light', state: 'OFF', brightness: 100, room: 'Bedroom', power: 0 },
  'light_kitchen': { id: 'light_kitchen', name: 'Kitchen Light', type: 'light', state: 'OFF', brightness: 100, room: 'Kitchen', power: 0 },
  'light_bathroom': { id: 'light_bathroom', name: 'Bathroom Light', type: 'light', state: 'OFF', brightness: 100, room: 'Bathroom', power: 0 },
  'light_hallway': { id: 'light_hallway', name: 'Hallway Light', type: 'light', state: 'OFF', brightness: 100, room: 'Hallway', power: 0 },
  'door_front': { id: 'door_front', name: 'Front Door', type: 'door', state: 'CLOSED', room: 'Hallway', location: 'Front Entrance' },
  'door_garage': { id: 'door_garage', name: 'Garage Door', type: 'door', state: 'CLOSED', room: 'Garage', location: 'Garage' },
  'door_bedroom': { id: 'door_bedroom', name: 'Bedroom Door', type: 'door', state: 'CLOSED', room: 'Bedroom', location: 'Bedroom' },
  'sensor_temp_living': { id: 'sensor_temp_living', name: 'Living Room Temp', type: 'temperature', value: 22, room: 'Living Room', location: 'Living Room' },
  'sensor_temp_bedroom': { id: 'sensor_temp_bedroom', name: 'Bedroom Temp', type: 'temperature', value: 20, room: 'Bedroom', location: 'Bedroom' },
  'sensor_temp_kitchen': { id: 'sensor_temp_kitchen', name: 'Kitchen Temp', type: 'temperature', value: 23, room: 'Kitchen', location: 'Kitchen' },
  'sensor_humidity_living': { id: 'sensor_humidity_living', name: 'Living Room Humidity', type: 'humidity', value: 45, room: 'Living Room', location: 'Living Room' },
  'sensor_humidity_bedroom': { id: 'sensor_humidity_bedroom', name: 'Bedroom Humidity', type: 'humidity', value: 40, room: 'Bedroom', location: 'Bedroom' },
  'plug_kitchen': { id: 'plug_kitchen', name: 'Kitchen Outlet', type: 'plug', state: 'OFF', power: 0, room: 'Kitchen' },
  'plug_living': { id: 'plug_living', name: 'Living Room Outlet', type: 'plug', state: 'OFF', power: 0, room: 'Living Room' }
};

// Energy consumption tracking (in Wh - Watt hours)
const energyLog = [];

// Default alert thresholds
const defaultAlertSettings = {
  temp_max: { type: 'temperature', maxThreshold: 30, minThreshold: 16, severity: 'critical' },
  humidity_max: { type: 'humidity', maxThreshold: 70, minThreshold: 30, severity: 'warning' }
};

// Helper function to log device changes
async function logDeviceChange(deviceId, previousState, newState, action) {
  try {
    const history = new DeviceHistory({
      deviceId,
      deviceName: devices[deviceId]?.name,
      previousState,
      newState,
      action
    });
    await history.save();
  } catch (err) {
    console.error('History logging error:', err);
  }
}

// Helper function to create alerts
async function checkAndCreateAlert(deviceId, value, type, room = null) {
  try {
    const settings = defaultAlertSettings[type === 'temperature' ? 'temp_max' : 'humidity_max'];
    
    if (value > settings.maxThreshold) {
      // Check if alert already exists and is active
      const existingAlert = await Alert.findOne({
        deviceId,
        type,
        status: 'active'
      });

      if (!existingAlert) {
        const alert = new Alert({
          type,
          deviceId,
          deviceName: devices[deviceId]?.name,
          room: room || devices[deviceId]?.room,
          title: `High ${type === 'temperature' ? 'Temperature' : 'Humidity'} in ${room || 'Home'}`,
          message: `${type === 'temperature' ? 'Temperature' : 'Humidity'} is ${value.toFixed(1)}${type === 'temperature' ? '°C' : '%'}, exceeds maximum of ${settings.maxThreshold}`,
          value,
          threshold: settings.maxThreshold,
          severity: settings.severity
        });
        await alert.save();
        console.log(`⚠️ Alert created: ${alert.title}`);
      }
    } else if (value < settings.minThreshold) {
      // Check if alert already exists and is active
      const existingAlert = await Alert.findOne({
        deviceId,
        type,
        status: 'active'
      });

      if (!existingAlert) {
        const alert = new Alert({
          type,
          deviceId,
          deviceName: devices[deviceId]?.name,
          room: room || devices[deviceId]?.room,
          title: `Low ${type === 'temperature' ? 'Temperature' : 'Humidity'} in ${room || 'Home'}`,
          message: `${type === 'temperature' ? 'Temperature' : 'Humidity'} is ${value.toFixed(1)}${type === 'temperature' ? '°C' : '%'}, below minimum of ${settings.minThreshold}`,
          value,
          threshold: settings.minThreshold,
          severity: 'warning'
        });
        await alert.save();
        console.log(`⚠️ Alert created: ${alert.title}`);
      }
    } else {
      // Resolve any active alerts for this device
      await Alert.updateMany(
        { deviceId, type, status: 'active' },
        { status: 'resolved', resolvedAt: new Date() }
      );
    }
  } catch (err) {
    console.error('Alert creation error:', err);
  }
}

// GET all devices
app.get('/api/devices', (req, res) => {
  res.json(devices);
});

// GET single device
app.get('/api/devices/:id', (req, res) => {
  const device = devices[req.params.id];
  if (device) {
    res.json(device);
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

// POST device control
app.post('/api/devices/:id/control', (req, res) => {
  const { id } = req.params;
  const device = devices[id];
  
  if (device) {
    const previousState = { ...device };
    
    if (['light', 'plug'].includes(device.type)) {
      if (req.body.action === 'toggle') {
        device.state = device.state === 'ON' ? 'OFF' : 'ON';
      } else if (req.body.state) {
        device.state = req.body.state;
      }
      
      if (req.body.brightness !== undefined) {
        device.brightness = Math.max(0, Math.min(100, req.body.brightness));
      }
      
      // Calculate power consumption
      if (device.type === 'light') {
        // Light consumes 60W * brightness/100
        device.power = device.state === 'ON' ? (60 * device.brightness / 100) : 0;
      } else if (device.type === 'plug') {
        device.power = device.state === 'ON' ? (Math.random() * 100 + 20) : 0;
      }
    } else if (device.type === 'door') {
      // Handle door toggle between OPEN and CLOSED
      if (req.body.action === 'toggle') {
        device.state = device.state === 'OPEN' ? 'CLOSED' : 'OPEN';
      } else if (req.body.state) {
        device.state = req.body.state;
      }
    }
    
    device.lastUpdated = new Date();
    logDeviceChange(id, previousState, device, req.body.action || 'update');
    
    // Log energy consumption
    energyLog.push({
      deviceId: id,
      deviceName: device.name,
      power: device.power,
      timestamp: new Date()
    });
  }
  
  res.json({ message: 'OK', device: device });
});

// GET device history
app.get('/api/devices/:id/history', async (req, res) => {
  try {
    const history = await DeviceHistory.find({ deviceId: req.params.id })
      .sort({ timestamp: -1 })
      .limit(50);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all history (with pagination)
app.get('/api/history', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = 100;
    const skip = (page - 1) * limit;
    
    const history = await DeviceHistory.find()
      .sort({ timestamp: -1 })
      .limit(limit)
      .skip(skip);
    
    const total = await DeviceHistory.countDocuments();
    
    res.json({
      data: history,
      pagination: { page, total, pages: Math.ceil(total / limit) }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET automations
app.get('/api/automations', async (req, res) => {
  try {
    const automations = await Automation.find();
    res.json(automations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create automation
app.post('/api/automations', async (req, res) => {
  try {
    const automation = new Automation(req.body);
    await automation.save();
    res.json(automation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update automation
app.put('/api/automations/:id', async (req, res) => {
  try {
    const automation = await Automation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(automation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE automation
app.delete('/api/automations/:id', async (req, res) => {
  try {
    await Automation.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all alerts
app.get('/api/alerts', async (req, res) => {
  try {
    const status = req.query.status || 'active';
    const alerts = await Alert.find({ status })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET alert statistics
app.get('/api/alerts/stats', async (req, res) => {
  try {
    const activeCount = await Alert.countDocuments({ status: 'active' });
    const criticalCount = await Alert.countDocuments({ status: 'active', severity: 'critical' });
    const warningCount = await Alert.countDocuments({ status: 'active', severity: 'warning' });
    
    res.json({
      total: activeCount,
      critical: criticalCount,
      warning: warningCount
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH resolve alert
app.patch('/api/alerts/:id/resolve', async (req, res) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved', resolvedAt: new Date(), actionTaken: req.body.action },
      { new: true }
    );
    res.json(alert);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET alert settings
app.get('/api/alert-settings', async (req, res) => {
  try {
    let settings = await AlertSettings.find();
    if (settings.length === 0) {
      // Initialize default settings
      const defaults = [
        { name: 'temp_max', type: 'temperature', maxThreshold: 30, minThreshold: 16, severity: 'critical' },
        { name: 'humidity_max', type: 'humidity', maxThreshold: 70, minThreshold: 30, severity: 'warning' }
      ];
      settings = await AlertSettings.insertMany(defaults);
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update alert settings
app.put('/api/alert-settings/:id', async (req, res) => {
  try {
    const settings = await AlertSettings.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET energy consumption stats
app.get('/api/energy-stats', (req, res) => {
  const now = new Date();
  const hourAgo = new Date(now - 60 * 60 * 1000);
  
  // Group energy log by device
  const stats = {
    currentPower: 0,
    hourlyConsumption: 0,
    peakDevices: [],
    byDevice: {}
  };
  
  energyLog.forEach(log => {
    if (log.timestamp >= hourAgo) {
      stats.hourlyConsumption += log.power * 0.0167; // Convert W to Wh for 1 min sample
      if (!stats.byDevice[log.deviceId]) {
        stats.byDevice[log.deviceId] = { name: log.deviceName, consumption: 0 };
      }
      stats.byDevice[log.deviceId].consumption += log.power * 0.0167;
    }
  });
  
  stats.currentPower = Object.values(devices).reduce((sum, d) => sum + (d.power || 0), 0);
  stats.peakDevices = Object.entries(stats.byDevice)
    .sort((a, b) => b[1].consumption - a[1].consumption)
    .slice(0, 5)
    .map(([id, data]) => ({ id, ...data }));
  
  res.json(stats);
});

// GET energy history with time range
app.get('/api/energy-history', (req, res) => {
  const { hours = 24 } = req.query;
  const now = new Date();
  const timeRange = new Date(now - hours * 60 * 60 * 1000);
  
  // Aggregate energy by hour
  const history = {};
  
  energyLog.forEach(log => {
    if (log.timestamp >= timeRange) {
      const hour = new Date(log.timestamp);
      hour.setMinutes(0, 0, 0);
      const key = hour.toISOString();
      
      if (!history[key]) {
        history[key] = 0;
      }
      history[key] += log.power * 0.0167; // Convert to Wh
    }
  });
  
  const data = Object.entries(history)
    .map(([time, consumption]) => ({ time, consumption: Math.round(consumption * 100) / 100 }))
    .sort((a, b) => new Date(a.time) - new Date(b.time));
  
  res.json({ hours, data });
});

// Simulate sensor updates with alert checking
setInterval(() => {
  // Update temperature sensors for all rooms
  devices['sensor_temp_living'].value = 20 + Math.random() * 5;
  devices['sensor_temp_bedroom'].value = 19 + Math.random() * 6;
  devices['sensor_temp_kitchen'].value = 21 + Math.random() * 4;
  
  // Update humidity sensors
  devices['sensor_humidity_living'].value = 40 + Math.random() * 20;
  devices['sensor_humidity_bedroom'].value = 35 + Math.random() * 25;
  
  // Check temperature alerts for each room
  checkAndCreateAlert('sensor_temp_living', devices['sensor_temp_living'].value, 'temperature', 'Living Room');
  checkAndCreateAlert('sensor_temp_bedroom', devices['sensor_temp_bedroom'].value, 'temperature', 'Bedroom');
  checkAndCreateAlert('sensor_temp_kitchen', devices['sensor_temp_kitchen'].value, 'temperature', 'Kitchen');
  checkAndCreateAlert('sensor_humidity_living', devices['sensor_humidity_living'].value, 'humidity', 'Living Room');
  checkAndCreateAlert('sensor_humidity_bedroom', devices['sensor_humidity_bedroom'].value, 'humidity', 'Bedroom');
}, 5000);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`Try: http://localhost:${PORT}/api/devices`);
});
