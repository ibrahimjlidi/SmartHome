import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

function Dashboard() {
  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDevices()
    const interval = setInterval(fetchDevices, 2000)
    return () => clearInterval(interval)
  }, [])

  const fetchDevices = async () => {
    try {
      const response = await axios.get(API_URL + '/devices')
      setDevices(Array.isArray(response.data) ? response.data : [])
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  const handleToggle = async (id, currentState) => {
    try {
      await axios.post(`${API_URL}/devices/${id}/control`, {
        action: 'toggle'
      })
      fetchDevices()
    } catch (error) {
      console.error('Error toggling device:', error)
    }
  }

  const handleBrightnessChange = async (id, brightness) => {
    try {
      await axios.post(`${API_URL}/devices/${id}/control`, {
        action: 'on',
        brightness: brightness
      })
      fetchDevices()
    } catch (error) {
      console.error('Error changing brightness:', error)
    }
  }

  const lights = devices.filter(d => d.type === 'light')
  const plugs = devices.filter(d => d.type === 'plug')
  const doors = devices.filter(d => d.type === 'door')
  const sensors = devices.filter(d => ['temperature', 'humidity'].includes(d.type))

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>🏠 Smart Home Dashboard</h1>
      {loading && <div style={{ color: 'white', textAlign: 'center', fontSize: '18px' }}>Loading...</div>}
      {!loading && devices.length === 0 && <div style={{ color: 'white', textAlign: 'center' }}>No devices found</div>}
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '10px 20px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px', display: 'inline-block', marginBottom: '30px', marginLeft: '50%', transform: 'translateX(-50%)' }}>{devices.length} Devices Connected</div>
      
      {lights.length > 0 && (
        <section style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '30px', marginTop: '30px' }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '24px', borderBottom: '3px solid #fbbf24', paddingBottom: '10px' }}>💡 Lights</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {lights.map(device => (
              <div key={device.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>{device.name}</div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>{device.location}</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', color: device.state ? '#fbbf24' : '#999' }}>
                  {device.state ? '✓ ON' : '○ OFF'}
                </div>
                <button 
                  onClick={() => handleToggle(device.id, device.state)}
                  style={{ width: '100%', padding: '10px', marginBottom: '10px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: device.state ? '#ef4444' : '#10b981', color: 'white' }}
                >
                  {device.state ? 'Turn Off' : 'Turn On'}
                </button>
                {device.state && (
                  <div style={{ marginTop: '10px' }}>
                    <label style={{ fontSize: '12px', color: '#666', display: 'block', marginBottom: '5px' }}>
                      Brightness: {device.brightness}%
                    </label>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={device.brightness || 100}
                      onChange={(e) => handleBrightnessChange(device.id, parseInt(e.target.value))}
                      style={{ width: '100%', cursor: 'pointer' }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {plugs.length > 0 && (
        <section style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '30px' }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '24px', borderBottom: '3px solid #10b981', paddingBottom: '10px' }}>🔌 Smart Plugs</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {plugs.map(device => (
              <div key={device.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>{device.name}</div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>{device.location}</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', color: device.state ? '#10b981' : '#999' }}>
                  {device.state ? '✓ ON' : '○ OFF'}
                </div>
                {device.powerConsumption && (
                  <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', color: '#3b82f6' }}>
                    ⚡ {device.powerConsumption}W
                  </div>
                )}
                <button 
                  onClick={() => handleToggle(device.id, device.state)}
                  style={{ width: '100%', padding: '10px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: device.state ? '#ef4444' : '#10b981', color: 'white' }}
                >
                  {device.state ? 'Turn Off' : 'Turn On'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {doors.length > 0 && (
        <section style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '30px' }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '24px', borderBottom: '3px solid #ef4444', paddingBottom: '10px' }}>🚪 Smart Doors</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {doors.map(device => (
              <div key={device.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>{device.name}</div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '12px' }}>{device.location}</div>
                <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px', color: device.state === 'OPEN' ? '#ef4444' : '#10b981' }}>
                  {device.state === 'OPEN' ? '🔓 OPEN' : '🔒 CLOSED'}
                </div>
                <button 
                  onClick={() => handleToggle(device.id, device.state === 'OPEN')}
                  style={{ width: '100%', padding: '10px', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', backgroundColor: device.state === 'OPEN' ? '#10b981' : '#ef4444', color: 'white' }}
                >
                  {device.state === 'OPEN' ? 'Close Door' : 'Open Door'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {sensors.length > 0 && (
        <section style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', marginBottom: '30px' }}>
          <h2 style={{ margin: '0 0 20px 0', color: '#333', fontSize: '24px', borderBottom: '3px solid #3b82f6', paddingBottom: '10px' }}>📊 Sensors</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {sensors.map(device => (
              <div key={device.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>{device.name}</div>
                <div style={{ fontSize: '12px', color: '#999', marginBottom: '16px' }}>{device.location}</div>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#3b82f6', textAlign: 'center' }}>
                  {device.value.toFixed(1)}{device.unit}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default Dashboard
