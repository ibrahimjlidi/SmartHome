# Quick Reference Guide

## 🚀 Start the Project (3 Terminal Windows)

### Terminal 1: MongoDB
```bash
mongod
```

### Terminal 2: Backend
```bash
cd backend
node src/server.js
# ✓ Backend running on http://localhost:5000
```

### Terminal 3: Frontend
```bash
cd frontend
npx vite
# ✓ Frontend running on http://localhost:5173
```

### Open Browser
```
http://localhost:5173
```

---

## 📱 Main Features

| Feature | Location | Controls |
|---------|----------|----------|
| **Floor Plan** | 🏠 Tab | Click door icons, device cards |
| **Lights** | All tabs | Toggle ON/OFF, adjust brightness |
| **Doors** | 🏠 & 📋 Tabs | Open/Close buttons |
| **Energy** | ⚡ Tab | View power consumption |
| **Alerts** | 🚨 Tab | View & resolve alerts |
| **History** | 📊 Tab | View device activity log |
| **Automations** | ⚙️ Tab | Create automation rules |

---

## 🎮 Device IDs

### Lights
- `light_living_room`
- `light_bedroom`
- `light_kitchen`
- `light_bathroom`
- `light_hallway`

### Doors
- `door_front`
- `door_garage`
- `door_bedroom`

### Plugs
- `plug_living`
- `plug_kitchen`

### Sensors
- `sensor_temp_living`
- `sensor_temp_bedroom`
- `sensor_temp_kitchen`
- `sensor_humidity_living`
- `sensor_humidity_bedroom`

---

## 🔧 Common Commands

### Backend
```bash
# Start server
node src/server.js

# Check MongoDB
mongo

# Install new package
npm install package-name
```

### Frontend
```bash
# Start dev server
npx vite

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 API Quick Calls

### Toggle a Light
```bash
curl -X POST http://localhost:5000/api/devices/light_living_room/control \
  -H "Content-Type: application/json" \
  -d '{"action":"toggle"}'
```

### Set Brightness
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

### Get All Devices
```bash
curl http://localhost:5000/api/devices
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **MongoDB not running** | Run `mongod` in terminal |
| **Port already in use** | Kill process or use different port |
| **Module not found** | Run `npm install` in correct folder |
| **API connection error** | Check backend is running on :5000 |
| **Vite error** | Clear node_modules and reinstall |

---

## 📂 Important Files

```
backend/
  ├── src/server.js              ← Main backend file
  └── src/models/                ← Database schemas

frontend/
  ├── src/components/
  │   ├── FloorPlan.jsx          ← Floor plan UI
  │   ├── Dashboard.jsx          ← Device dashboard
  │   ├── EnergyAnalytics.jsx    ← Energy tracking
  │   └── ...                    ← Other components
  └── App.jsx                    ← Main app file
```

---

## 🚀 GitHub Setup

```bash
# Initialize git (if not already done)
git init

# Add remote
git remote add origin https://github.com/yourusername/smart-home.git

# Add all files
git add .

# First commit
git commit -m "Initial commit: Smart home IoT platform"

# Push to GitHub
git push -u origin main
```

---

## 📦 Dependencies

### Backend
- express
- cors
- mongoose
- mongodb

### Frontend
- react
- axios
- vite

Install with:
```bash
npm install
```

---

## 🎯 Next Steps

1. ✅ Clone and run the project
2. ✅ Explore all features
3. ✅ Modify device configurations
4. ✅ Create custom automations
5. ✅ Deploy to production

---

**Need help?** Check README.md, DEPLOYMENT.md, or open an issue on GitHub!
