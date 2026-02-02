# 🏠 Smart Home IoT Platform

A full-stack MERN (MongoDB, Express, React, Node.js) smart home automation system with real-time device control, energy tracking, automations, and security alerts.

## ✨ Features

- **🎨 Interactive Floor Plan** - Visual isometric home layout with real-time device status
- **💡 Smart Lighting** - Control lights in 5 rooms with brightness adjustment
- **🔌 Smart Plugs** - Manage power outlets with energy consumption tracking
- **🚪 Smart Doors** - Open/close doors from anywhere (Front, Garage, Bedroom)
- **📊 Energy Analytics** - Real-time power consumption monitoring and trends
- **🚨 Security Alerts** - Temperature and humidity monitoring with automatic alerts
- **⚙️ Automations** - Create trigger-action rules for smart home scenarios
- **📈 Device History** - Track all device state changes with timestamps
- **🔄 Real-time Updates** - Live device status refresh every 2 seconds

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI library
- **Vite 7.3.1** - Fast bundler
- **Axios 1.13.4** - HTTP client
- **CSS-in-JS** - Inline styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/smart-home.git
cd smart-home
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start MongoDB (if not running)
# Windows: mongod
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Start the backend server
node src/server.js

# Server will run on http://localhost:5000
```

### 3. Frontend Setup (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npx vite

# Frontend will run on http://localhost:5173
```

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📁 Project Structure

```
smart-home/
├── backend/
│   ├── src/
│   │   ├── server.js              # Express server & API endpoints
│   │   └── models/                # MongoDB schemas
│   │       ├── Device.js
│   │       ├── DeviceHistory.js
│   │       ├── Automation.js
│   │       ├── Alert.js
│   │       └── AlertSettings.js
│   ├── package.json
│   └── node_modules/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main application component
│   │   ├── index.html            # HTML entry point
│   │   ├── components/
│   │   │   ├── FloorPlan.jsx     # Interactive floor plan
│   │   │   ├── Dashboard.jsx     # Device control dashboard
│   │   │   ├── HouseView.jsx     # Room-based view
│   │   │   ├── Energy Analytics.jsx
│   │   │   ├── Alerts.jsx
│   │   │   ├── History.jsx
│   │   │   └── Automations.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── package.json
│   └── node_modules/
│
├── README.md                      # This file
└── .gitignore
```

## 🎮 Usage Guide

### Navigation Tabs

1. **🏠 Floor Plan** - Visual home layout with device controls
   - Click door indicators to toggle open/closed
   - Click device cards to control lights and plugs

2. **🏘️ House View** - Traditional room-based view
   - Shows all rooms and their devices

3. **📋 Dashboard** - Card-based device management
   - Organize by type (Lights, Plugs, Doors, Sensors)
   - Adjust brightness for lights

4. **⚡ Energy** - Power consumption analytics
   - View real-time power draw
   - Historical consumption trends
   - Time range filters (1H, 6H, 24H, 7D)

5. **🚨 Alerts** - Active security alerts
   - Temperature and humidity alerts
   - Manual resolution

6. **📊 History** - Device activity log
   - Paginated history of all device changes
   - Timestamps and state information

7. **⚙️ Automations** - Create automation rules
   - Set up trigger-action scenarios
   - Automate routine tasks

## 🏠 Smart Devices

### Lights (5 devices)
- Living Room Light
- Bedroom Light
- Kitchen Light
- Bathroom Light
- Hallway Light

**Controls**: On/Off, Brightness (0-100%)

### Smart Plugs (2 devices)
- Living Room Outlet
- Kitchen Outlet

**Controls**: On/Off, Power monitoring

### Smart Doors (3 devices)
- Front Door
- Garage Door
- Bedroom Door

**Controls**: Open/Close

### Sensors (5 devices)
- Living Room Temperature & Humidity
- Bedroom Temperature & Humidity
- Kitchen Temperature

**Data**: Real-time readings

## 🔧 API Endpoints

### Devices
```
GET  /api/devices              - Get all devices
POST /api/devices/:id/control  - Control a device
```

### History
```
GET /api/history              - Device activity history
```

### Energy
```
GET /api/energy-stats         - Current power stats
GET /api/energy-history       - Historical consumption
```

### Alerts
```
GET /api/alerts               - Get active alerts
PUT /api/alerts/:id           - Resolve an alert
```

### Automations
```
GET  /api/automations         - Get all automations
POST /api/automations         - Create automation
PUT  /api/automations/:id     - Update automation
DELETE /api/automations/:id   - Delete automation
```

## 📝 Device Control Examples

### Toggle a Light
```bash
curl -X POST http://localhost:5000/api/devices/light_living_room/control \
  -H "Content-Type: application/json" \
  -d '{"action":"toggle"}'
```

### Set Light Brightness
```bash
curl -X POST http://localhost:5000/api/devices/light_living_room/control \
  -H "Content-Type: application/json" \
  -d '{"action":"on","brightness":75}'
```

### Open a Door
```bash
curl -X POST http://localhost:5000/api/devices/door_front/control \
  -H "Content-Type: application/json" \
  -d '{"action":"toggle"}'
```

## 🌍 Environment Variables

Create a `.env` file in the backend directory (optional):

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/smart-home

# Server Port
PORT=5000
```

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use
If port 5000 or 5173 is already in use:
```bash
# Change backend port in server.js
# Change frontend port: npx vite --port 5174
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📦 Installation Summary

### Windows Users
```bash
# Clone and setup backend
git clone https://github.com/yourusername/smart-home.git
cd smart-home\backend
npm install
node src\server.js

# In new terminal: setup frontend
cd smart-home\frontend
npm install
npx vite
```

### macOS/Linux Users
```bash
# Clone and setup backend
git clone https://github.com/yourusername/smart-home.git
cd smart-home/backend
npm install
node src/server.js

# In new terminal: setup frontend
cd smart-home/frontend
npm install
npx vite
```

## 🎯 Next Steps

1. Modify device configurations in `backend/src/server.js`
2. Add more rooms by editing the rooms array
3. Create custom automations in the UI
4. Set up MongoDB persistence
5. Deploy to cloud (Heroku, AWS, Google Cloud, etc.)

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Brahim - Smart Home Developer

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Happy automating! 🏠✨**
