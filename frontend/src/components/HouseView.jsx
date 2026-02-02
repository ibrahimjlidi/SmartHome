import React, { useState, useEffect } from "react"
import axios from "axios"

const API_URL = "http://localhost:5000/api"

export default function HouseView() {
  const [devices, setDevices] = useState({})
  const [loading, setLoading] = useState(true)
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    fetchDevices()
    fetchAlerts()
    const interval = setInterval(fetchDevices, 2000)
    const alertInterval = setInterval(fetchAlerts, 3000)
    return () => {
      clearInterval(interval)
      clearInterval(alertInterval)
    }
  }, [])

  const fetchDevices = async () => {
    try {
      const { data } = await axios.get(API_URL + '/devices')
      setDevices(data)
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const fetchAlerts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/alerts?status=active`)
      setAlerts(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const toggleDevice = async (deviceId) => {
    try {
      await axios.post(`${API_URL}/devices/${deviceId}/control`, { action: 'toggle' })
      fetchDevices()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const setBrightness = async (deviceId, brightness) => {
    try {
      await axios.post(`${API_URL}/devices/${deviceId}/control`, { brightness })
      fetchDevices()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  // Room configuration
  const rooms = [
    { id: 'living_room', name: '🛋️ Living Room', lights: ['light_living_room'], plugs: ['plug_living'], sensors: ['sensor_temp_living', 'sensor_humidity_living'] },
    { id: 'bedroom', name: '🛏️ Bedroom', lights: ['light_bedroom'], plugs: [], sensors: ['sensor_temp_bedroom', 'sensor_humidity_bedroom'] },
    { id: 'kitchen', name: '🍳 Kitchen', lights: ['light_kitchen'], plugs: ['plug_kitchen'], sensors: ['sensor_temp_kitchen'] },
    { id: 'bathroom', name: '🚿 Bathroom', lights: ['light_bathroom'], plugs: [], sensors: [] },
    { id: 'hallway', name: '🚪 Hallway', lights: ['light_hallway'], plugs: [], sensors: [] }
  ]

  if (loading) return <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>Loading house...</div>

  return (
    <div className="house-view" style={{ padding: '20px', color: 'white' }}>
      {/* Alert Banner */}
      {alerts.length > 0 && (
        <div style={{
          background: 'linear-gradient(135deg, #f5576c 0%, #f093fb 100%)',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          animation: 'pulse 2s infinite'
        }}>
          <strong>🚨 {alerts.length} Active Alert{alerts.length > 1 ? 's' : ''}</strong>
          {alerts.map((a, i) => (
            <div key={i} style={{ fontSize: '12px', marginTop: '5px' }}>
              {a.room ? `[${a.room}]` : ''} {a.title}
            </div>
          ))}
        </div>
      )}

      {/* Rooms Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {rooms.map(room => (
          <div key={room.id} style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '20px',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
          }}>
            <h3 style={{ marginTop: 0, marginBottom: '15px', fontSize: '18px' }}>{room.name}</h3>

            {/* Lights */}
            {room.lights.length > 0 && (
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '8px', textTransform: 'uppercase' }}>💡 Lights</div>
                {room.lights.map(lightId => {
                  const light = devices[lightId]
                  if (!light) return null
                  return (
                    <div key={lightId} style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '12px',
                      borderRadius: '8px',
                      marginBottom: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontWeight: 500 }}>{light.name}</span>
                        <button
                          onClick={() => toggleDevice(lightId)}
                          style={{
                            background: light.state === 'ON' ? 'linear-gradient(135deg, #FFD700, #FFA500)' : '#444',
                            color: light.state === 'ON' ? '#333' : '#999',
                            border: 'none',
                            padding: '5px 12px',
                            borderRadius: '5px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '12px'
                          }}
                        >
                          {light.state}
                        </button>
                      </div>

                      {light.state === 'ON' && (
                        <div style={{ marginTop: '8px' }}>
                          <div style={{ fontSize: '12px', marginBottom: '4px' }}>
                            Brightness: <strong>{light.brightness}%</strong>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={light.brightness || 100}
                            onChange={(e) => setBrightness(lightId, parseInt(e.target.value))}
                            style={{
                              width: '100%',
                              cursor: 'pointer',
                              accentColor: '#FFD700'
                            }}
                          />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}

            {/* Plugs */}
            {room.plugs.length > 0 && (
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '8px', textTransform: 'uppercase' }}>🔌 Smart Plugs</div>
                {room.plugs.map(plugId => {
                  const plug = devices[plugId]
                  if (!plug) return null
                  return (
                    <div key={plugId} style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '12px',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{plug.name}</div>
                        {plug.state === 'ON' && (
                          <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '4px' }}>
                            Power: {plug.power.toFixed(1)}W
                          </div>
                        )}
                      </div>
                      <button
                        onClick={() => toggleDevice(plugId)}
                        style={{
                          background: plug.state === 'ON' ? '#4CAF50' : '#444',
                          color: 'white',
                          border: 'none',
                          padding: '5px 12px',
                          borderRadius: '5px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '12px'
                        }}
                      >
                        {plug.state}
                      </button>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Sensors */}
            {room.sensors.length > 0 && (
              <div>
                <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '8px', textTransform: 'uppercase' }}>📊 Sensors</div>
                {room.sensors.map(sensorId => {
                  const sensor = devices[sensorId]
                  if (!sensor) return null
                  
                  const isTemp = sensor.type === 'temperature'
                  const icon = isTemp ? '🌡️' : '💧'
                  const unit = isTemp ? '°C' : '%'
                  
                  // Check if sensor has alerts
                  const hasAlert = alerts.some(a => a.deviceId === sensorId)
                  
                  return (
                    <div key={sensorId} style={{
                      background: hasAlert ? 'rgba(255, 87, 108, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                      padding: '10px',
                      borderRadius: '8px',
                      marginBottom: '8px',
                      borderLeft: hasAlert ? '3px solid #FF5763' : 'none'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px' }}>{icon} {sensor.name}</span>
                        <span style={{
                          fontWeight: 'bold',
                          color: hasAlert ? '#FF5763' : '#FFD700'
                        }}>
                          {sensor.value?.toFixed(1)}{unit}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </div>
  )
}
