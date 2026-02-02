import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

export default function FloorPlan() {
  const [devices, setDevices] = useState({})
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDevice, setSelectedDevice] = useState(null)

  useEffect(() => {
    fetchDevices()
    fetchAlerts()
    const interval = setInterval(() => {
      fetchDevices()
      fetchAlerts()
    }, 2000)
    return () => clearInterval(interval)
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

  if (loading) return <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>Loading...</div>

  return (
    <div style={{
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0', color: 'white', fontSize: '28px' }}>🏠 Smart Home</h1>
          <p style={{ margin: '5px 0 0 0', color: 'rgba(255,255,255,0.8)', fontSize: '13px' }}>Floor Plan Overview</p>
        </div>
        {alerts.length > 0 && (
          <div style={{
            background: 'rgba(255,59,48,0.9)',
            color: 'white',
            padding: '8px 14px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: 'bold',
            animation: 'pulse 2s infinite'
          }}>
            🚨 {alerts.length} Alert{alerts.length > 1 ? 's' : ''}
          </div>
        )}
      </div>

      {/* Main Floor Plan */}
      <div style={{
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        {/* SVG Floor Plan */}
        <svg viewBox="0 0 480 320" style={{
          width: '100%',
          height: '100%',
          maxWidth: '800px',
          maxHeight: '400px',
          filter: 'drop-shadow(0 20px 60px rgba(0,0,0,0.3))'
        }}>
          <defs>
            <linearGradient id="darkBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#1a1a3e', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0d1b2a', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="lightBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#2d3561', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#1e2541', stopOpacity: 1 }} />
            </linearGradient>
            <filter id="roomGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="lightGlow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width="480" height="320" fill="url(#darkBg)" />

          {/* Living Room - Large top left */}
          <rect x="20" y="20" width="160" height="140" fill="#3a5f8f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="100" y="95" textAnchor="middle" dominantBaseline="middle" fontSize="40" fill="rgba(255,255,255,0.3)">🛋️</text>
          <text x="30" y="35" fontSize="12" fill="white" fontWeight="bold">Living Room</text>
          {/* Light indicator */}
          {devices['light_living_room'] && (
            <circle
              cx="160" cy="25" r="6"
              fill={devices['light_living_room'].state === 'ON' ? '#FFD700' : '#555'}
              filter={devices['light_living_room'].state === 'ON' ? 'url(#lightGlow)' : 'none'}
              stroke={devices['light_living_room'].state === 'ON' ? '#FFA500' : '#333'}
              strokeWidth="1.5"
              cursor="pointer"
              onClick={() => toggleDevice('light_living_room')}
              style={{ transition: 'all 0.3s' }}
            />
          )}

          {/* Bedroom - Top right */}
          <rect x="200" y="20" width="120" height="140" fill="#4a5f8f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="260" y="95" textAnchor="middle" dominantBaseline="middle" fontSize="40" fill="rgba(255,255,255,0.3)">🛏️</text>
          <text x="210" y="35" fontSize="12" fill="white" fontWeight="bold">Bedroom</text>
          {/* Light indicator */}
          {devices['light_bedroom'] && (
            <circle
              cx="308" cy="25" r="6"
              fill={devices['light_bedroom'].state === 'ON' ? '#FFD700' : '#555'}
              filter={devices['light_bedroom'].state === 'ON' ? 'url(#lightGlow)' : 'none'}
              stroke={devices['light_bedroom'].state === 'ON' ? '#FFA500' : '#333'}
              strokeWidth="1.5"
              cursor="pointer"
              onClick={() => toggleDevice('light_bedroom')}
              style={{ transition: 'all 0.3s' }}
            />
          )}

          {/* Kitchen - Bottom left */}
          <rect x="20" y="180" width="120" height="120" fill="#3d5f8f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="80" y="240" textAnchor="middle" dominantBaseline="middle" fontSize="40" fill="rgba(255,255,255,0.3)">🍳</text>
          <text x="30" y="195" fontSize="12" fill="white" fontWeight="bold">Kitchen</text>
          {/* Light indicator */}
          {devices['light_kitchen'] && (
            <circle
              cx="128" cy="185" r="6"
              fill={devices['light_kitchen'].state === 'ON' ? '#FFD700' : '#555'}
              filter={devices['light_kitchen'].state === 'ON' ? 'url(#lightGlow)' : 'none'}
              stroke={devices['light_kitchen'].state === 'ON' ? '#FFA500' : '#333'}
              strokeWidth="1.5"
              cursor="pointer"
              onClick={() => toggleDevice('light_kitchen')}
              style={{ transition: 'all 0.3s' }}
            />
          )}

          {/* Bathroom - Bottom center */}
          <rect x="160" y="200" width="100" height="100" fill="#425f9f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="210" y="250" textAnchor="middle" dominantBaseline="middle" fontSize="40" fill="rgba(255,255,255,0.3)">🚿</text>
          <text x="170" y="215" fontSize="12" fill="white" fontWeight="bold">Bathroom</text>
          {/* Light indicator */}
          {devices['light_bathroom'] && (
            <circle
              cx="258" cy="205" r="6"
              fill={devices['light_bathroom'].state === 'ON' ? '#FFD700' : '#555'}
              filter={devices['light_bathroom'].state === 'ON' ? 'url(#lightGlow)' : 'none'}
              stroke={devices['light_bathroom'].state === 'ON' ? '#FFA500' : '#333'}
              strokeWidth="1.5"
              cursor="pointer"
              onClick={() => toggleDevice('light_bathroom')}
              style={{ transition: 'all 0.3s' }}
            />
          )}

          {/* Hallway - Top right small */}
          <rect x="340" y="20" width="120" height="140" fill="#485f8f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="400" y="95" textAnchor="middle" dominantBaseline="middle" fontSize="40" fill="rgba(255,255,255,0.3)">🚪</text>
          <text x="350" y="35" fontSize="12" fill="white" fontWeight="bold">Hallway</text>
          {/* Light indicator */}
          {devices['light_hallway'] && (
            <circle
              cx="448" cy="25" r="6"
              fill={devices['light_hallway'].state === 'ON' ? '#FFD700' : '#555'}
              filter={devices['light_hallway'].state === 'ON' ? 'url(#lightGlow)' : 'none'}
              stroke={devices['light_hallway'].state === 'ON' ? '#FFA500' : '#333'}
              strokeWidth="1.5"
              cursor="pointer"
              onClick={() => toggleDevice('light_hallway')}
              style={{ transition: 'all 0.3s' }}
            />
          )}

          {/* Decorative elements */}
          <rect x="280" y="200" width="80" height="100" fill="#435f8f" stroke="#5a8fc4" strokeWidth="2" rx="8" />
          <text x="320" y="250" textAnchor="middle" dominantBaseline="middle" fontSize="35" fill="rgba(255,255,255,0.2)">🔌</text>

          {/* Accent lines */}
          <line x1="20" y1="170" x2="340" y2="170" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        </svg>
      </div>

      {/* Bottom Control Panel */}
      <div style={{
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(15px)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '16px',
        padding: '16px',
        maxHeight: '140px',
        overflowY: 'auto'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))', gap: '10px' }}>
          {/* Lights */}
          {['light_living_room', 'light_bedroom', 'light_kitchen', 'light_bathroom', 'light_hallway'].map(lightId => {
            const light = devices[lightId]
            if (!light) return null
            const isOn = light.state === 'ON'
            const roomName = light.name.split(' ')[0]
            return (
              <div key={lightId} style={{
                background: isOn ? 'linear-gradient(135deg, rgba(255,215,0,0.3), rgba(255,165,0,0.2))' : 'rgba(255,255,255,0.08)',
                border: isOn ? '2px solid rgba(255,215,0,0.5)' : '1px solid rgba(255,255,255,0.2)',
                borderRadius: '10px',
                padding: '10px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                color: 'white'
              }} onClick={() => toggleDevice(lightId)}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>💡</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '5px' }}>{roomName}</div>
                <div style={{ fontSize: '10px', color: isOn ? '#FFD700' : '#aaa' }}>{isOn ? '✓ ON' : '○ OFF'}</div>
                {isOn && <div style={{ fontSize: '9px', marginTop: '3px', color: '#FFD700' }}>{light.brightness}%</div>}
              </div>
            )
          })}

          {/* Smart Plugs */}
          {['plug_living', 'plug_kitchen'].map(plugId => {
            const plug = devices[plugId]
            if (!plug) return null
            const isOn = plug.state === 'ON'
            const plugName = plug.name.split(' ')[0]
            return (
              <div key={plugId} style={{
                background: isOn ? 'linear-gradient(135deg, rgba(76,175,80,0.3), rgba(69,160,73,0.2))' : 'rgba(255,255,255,0.08)',
                border: isOn ? '2px solid rgba(76,175,80,0.5)' : '1px solid rgba(255,255,255,0.2)',
                borderRadius: '10px',
                padding: '10px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                color: 'white'
              }} onClick={() => toggleDevice(plugId)}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>🔌</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '5px' }}>{plugName}</div>
                <div style={{ fontSize: '10px', color: isOn ? '#4CAF50' : '#aaa' }}>{isOn ? '✓ ON' : '○ OFF'}</div>
                {isOn && <div style={{ fontSize: '9px', marginTop: '3px', color: '#4CAF50' }}>{plug.powerConsumption?.toFixed(0) || '0'}W</div>}
              </div>
            )
          })}

          {/* Doors */}
          {['door_front', 'door_garage', 'door_bedroom'].map(doorId => {
            const door = devices[doorId]
            if (!door) return null
            const isOpen = door.state === 'OPEN'
            const doorName = door.name.split(' ')[0]
            return (
              <div key={doorId} style={{
                background: isOpen ? 'linear-gradient(135deg, rgba(244,67,54,0.3), rgba(229,57,53,0.2))' : 'linear-gradient(135deg, rgba(76,175,80,0.3), rgba(69,160,73,0.2))',
                border: isOpen ? '2px solid rgba(244,67,54,0.5)' : '2px solid rgba(76,175,80,0.5)',
                borderRadius: '10px',
                padding: '10px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s',
                color: 'white'
              }} onClick={() => toggleDevice(doorId)}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>🚪</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '5px' }}>{doorName}</div>
                <div style={{ fontSize: '10px', color: isOpen ? '#F44336' : '#4CAF50' }}>{isOpen ? '✓ OPEN' : '✓ CLOSED'}</div>
              </div>
            )
          })}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}
