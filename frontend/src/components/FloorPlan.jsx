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
        marginBottom: '15px',
        perspective: '1200px'
      }}>
        {/* SVG 3D Floor Plan */}
        <svg viewBox="0 0 1000 600" style={{
          width: '100%',
          height: '100%',
          maxWidth: '1000px',
          maxHeight: '600px',
          filter: 'drop-shadow(0 30px 80px rgba(0,0,0,0.5))'
        }}>
          <defs>
            {/* Gradients */}
            <linearGradient id="floorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#8b7355', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#5d4037', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#e8dcc8', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#d7ccbb', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="windowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#87ceeb', stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: '#4a9fd8', stopOpacity: 0.6 }} />
            </linearGradient>
            
            {/* Filters */}
            <filter id="shadow">
              <feDropShadow dx="3" dy="3" stdDeviation="4" floodOpacity="0.3" />
            </filter>
            <filter id="lightGlow3d">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <pattern id="woodFloor" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <rect width="20" height="20" fill="#8b7355" />
              <line x1="0" y1="0" x2="20" y2="0" stroke="#5d4037" strokeWidth="0.5" opacity="0.3" />
              <line x1="0" y1="10" x2="20" y2="10" stroke="#5d4037" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>

          {/* Background - Sky/Wall */}
          <rect width="1000" height="600" fill="#2c2c3c" />
          
          {/* Ground/Floor Base */}
          <ellipse cx="500" cy="500" rx="450" ry="120" fill="rgba(0,0,0,0.15)" />

          {/* LIVING ROOM - Front Left */}
          <g>
            {/* Floor */}
            <polygon points="150,280 350,280 400,450 50,450" fill="url(#floorGrad)" stroke="#5d4037" strokeWidth="2" />
            {/* Back wall */}
            <polygon points="150,180 350,180 350,280 150,280" fill="url(#wallGrad)" stroke="#8d6e63" strokeWidth="2" />
            {/* Left wall */}
            <polygon points="50,320 150,280 150,180 50,220" fill="#d7ccbb" stroke="#8d6e63" strokeWidth="2" />
            {/* Right wall */}
            <polygon points="350,280 400,320 400,220 350,180" fill="#c5b9a3" stroke="#8d6e63" strokeWidth="2" />
            
            {/* Windows */}
            <rect x="170" y="200" width="50" height="40" fill="url(#windowGrad)" stroke="#666" strokeWidth="1.5" />
            <line x1="195" y1="200" x2="195" y2="240" stroke="#666" strokeWidth="1" />
            <line x1="170" y1="220" x2="220" y2="220" stroke="#666" strokeWidth="1" />
            
            {/* Door */}
            <g cursor="pointer" onClick={() => toggleDevice('door_front')}>
              <rect x="300" y="240" width="35" height="60" fill={devices['door_front']?.state === 'OPEN' ? '#9c7e5e' : '#8b6f47'} stroke="#5d4037" strokeWidth="2" />
              <circle cx="330" cy="270" r="4" fill="#daa520" />
              <text x="308" y="315" fontSize="12" fill="white" fontWeight="bold">{devices['door_front']?.state === 'OPEN' ? '🚪' : '🚪'}</text>
            </g>

            {/* Furniture */}
            <rect x="200" y="330" width="80" height="60" fill="#c67c4e" stroke="#8b5a3c" strokeWidth="2" rx="4" />
            <text x="240" y="365" textAnchor="middle" dominantBaseline="middle" fontSize="28">🛋️</text>
            
            {/* Light indicator */}
            {devices['light_living_room'] && (
              <circle
                cx="250" cy="200" r="8"
                fill={devices['light_living_room'].state === 'ON' ? '#FFD700' : '#555'}
                filter={devices['light_living_room'].state === 'ON' ? 'url(#lightGlow3d)' : 'none'}
                stroke={devices['light_living_room'].state === 'ON' ? '#FFA500' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('light_living_room')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Label */}
            <text x="200" y="150" fontSize="16" fill="white" fontWeight="bold">Living Room</text>
          </g>

          {/* BEDROOM - Back Right */}
          <g>
            {/* Floor */}
            <polygon points="450,150 650,150 720,280 380,280" fill="url(#floorGrad)" stroke="#5d4037" strokeWidth="2" />
            {/* Wall back */}
            <polygon points="450,50 650,50 650,150 450,150" fill="url(#wallGrad)" stroke="#8d6e63" strokeWidth="2" />
            {/* Wall left */}
            <polygon points="380,190 450,150 450,50 380,90" fill="#d7ccbb" stroke="#8d6e63" strokeWidth="2" />
            {/* Wall right */}
            <polygon points="650,150 720,190 720,90 650,50" fill="#c5b9a3" stroke="#8d6e63" strokeWidth="2" />
            
            {/* Window */}
            <rect x="500" y="80" width="50" height="40" fill="url(#windowGrad)" stroke="#666" strokeWidth="1.5" />
            <line x1="525" y1="80" x2="525" y2="120" stroke="#666" strokeWidth="1" />
            <line x1="500" y1="100" x2="550" y2="100" stroke="#666" strokeWidth="1" />
            
            {/* Door */}
            <g cursor="pointer" onClick={() => toggleDevice('door_bedroom')}>
              <rect x="670" y="160" width="35" height="60" fill={devices['door_bedroom']?.state === 'OPEN' ? '#9c7e5e' : '#8b6f47'} stroke="#5d4037" strokeWidth="2" />
              <circle cx="700" cy="190" r="4" fill="#daa520" />
            </g>

            {/* Bed */}
            <rect x="520" y="190" width="70" height="50" fill="#d4a574" stroke="#8b6f47" strokeWidth="2" rx="3" />
            <text x="555" y="220" textAnchor="middle" dominantBaseline="middle" fontSize="24">🛏️</text>
            
            {/* Light indicator */}
            {devices['light_bedroom'] && (
              <circle
                cx="550" cy="80" r="8"
                fill={devices['light_bedroom'].state === 'ON' ? '#FFD700' : '#555'}
                filter={devices['light_bedroom'].state === 'ON' ? 'url(#lightGlow3d)' : 'none'}
                stroke={devices['light_bedroom'].state === 'ON' ? '#FFA500' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('light_bedroom')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Label */}
            <text x="550" y="40" fontSize="16" fill="white" fontWeight="bold">Bedroom</text>
          </g>

          {/* KITCHEN - Bottom Left */}
          <g>
            {/* Floor */}
            <polygon points="50,450 250,450 300,580 0,580" fill="url(#floorGrad)" stroke="#5d4037" strokeWidth="2" />
            {/* Wall */}
            <polygon points="50,360 250,360 250,450 50,450" fill="url(#wallGrad)" stroke="#8d6e63" strokeWidth="2" />
            {/* Side wall */}
            <polygon points="0,400 50,450 50,360 0,310" fill="#d7ccbb" stroke="#8d6e63" strokeWidth="2" />
            {/* Right wall */}
            <polygon points="250,450 300,490 300,400 250,360" fill="#c5b9a3" stroke="#8d6e63" strokeWidth="2" />
            
            {/* Counter */}
            <rect x="100" y="380" width="100" height="40" fill="#a0826d" stroke="#5d4037" strokeWidth="2" rx="2" />
            <text x="150" y="405" textAnchor="middle" dominantBaseline="middle" fontSize="24">🍳</text>
            
            {/* Light indicator */}
            {devices['light_kitchen'] && (
              <circle
                cx="150" cy="370" r="8"
                fill={devices['light_kitchen'].state === 'ON' ? '#FFD700' : '#555'}
                filter={devices['light_kitchen'].state === 'ON' ? 'url(#lightGlow3d)' : 'none'}
                stroke={devices['light_kitchen'].state === 'ON' ? '#FFA500' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('light_kitchen')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Plug indicator */}
            {devices['plug_kitchen'] && (
              <circle
                cx="220" cy="400" r="8"
                fill={devices['plug_kitchen'].state === 'ON' ? '#4CAF50' : '#555'}
                stroke={devices['plug_kitchen'].state === 'ON' ? '#45a049' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('plug_kitchen')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Label */}
            <text x="100" y="330" fontSize="16" fill="white" fontWeight="bold">Kitchen</text>
          </g>

          {/* BATHROOM - Bottom Center */}
          <g>
            {/* Floor */}
            <polygon points="300,480 420,480 450,580 270,580" fill="url(#floorGrad)" stroke="#5d4037" strokeWidth="2" />
            {/* Wall */}
            <polygon points="300,400 420,400 420,480 300,480" fill="url(#wallGrad)" stroke="#8d6e63" strokeWidth="2" />
            {/* Side walls */}
            <polygon points="270,440 300,480 300,400 270,360" fill="#d7ccbb" stroke="#8d6e63" strokeWidth="2" />
            <polygon points="420,480 450,520 450,440 420,400" fill="#c5b9a3" stroke="#8d6e63" strokeWidth="2" />
            
            {/* Toilet/Sink */}
            <circle cx="340" cy="440" r="15" fill="#e8e8e8" stroke="#999" strokeWidth="1.5" />
            <rect x="375" y="430" width="25" height="20" fill="#e8e8e8" stroke="#999" strokeWidth="1.5" rx="2" />
            <text x="360" y="485" textAnchor="middle" dominantBaseline="middle" fontSize="20">🚿</text>
            
            {/* Light indicator */}
            {devices['light_bathroom'] && (
              <circle
                cx="360" cy="410" r="8"
                fill={devices['light_bathroom'].state === 'ON' ? '#FFD700' : '#555'}
                filter={devices['light_bathroom'].state === 'ON' ? 'url(#lightGlow3d)' : 'none'}
                stroke={devices['light_bathroom'].state === 'ON' ? '#FFA500' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('light_bathroom')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Label */}
            <text x="340" y="360" fontSize="16" fill="white" fontWeight="bold">Bathroom</text>
          </g>

          {/* HALLWAY - Top Center */}
          <g>
            {/* Floor */}
            <polygon points="380,280 720,280 770,380 330,380" fill="url(#floorGrad)" stroke="#5d4037" strokeWidth="2" />
            {/* Wall back */}
            <polygon points="380,180 720,180 720,280 380,280" fill="url(#wallGrav)" stroke="#8d6e63" strokeWidth="2" />
            {/* Side walls */}
            <polygon points="330,320 380,280 380,180 330,220" fill="#d7ccbb" stroke="#8d6e63" strokeWidth="2" />
            <polygon points="720,280 770,320 770,220 720,180" fill="#c5b9a3" stroke="#8d6e63" strokeWidth="2" />
            
            {/* Central Door */}
            <g cursor="pointer" onClick={() => toggleDevice('door_garage')}>
              <rect x="535" y="230" width="40" height="70" fill={devices['door_garage']?.state === 'OPEN' ? '#9c7e5e' : '#8b6f47'} stroke="#5d4037" strokeWidth="2" />
              <circle cx="570" cy="265" r="5" fill="#daa520" />
            </g>
            
            {/* Light indicator */}
            {devices['light_hallway'] && (
              <circle
                cx="550" cy="200" r="8"
                fill={devices['light_hallway'].state === 'ON' ? '#FFD700' : '#555'}
                filter={devices['light_hallway'].state === 'ON' ? 'url(#lightGlow3d)' : 'none'}
                stroke={devices['light_hallway'].state === 'ON' ? '#FFA500' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('light_hallway')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Plug indicator */}
            {devices['plug_living'] && (
              <circle
                cx="650" cy="250" r="8"
                fill={devices['plug_living'].state === 'ON' ? '#4CAF50' : '#555'}
                stroke={devices['plug_living'].state === 'ON' ? '#45a049' : '#333'}
                strokeWidth="2"
                cursor="pointer"
                onClick={() => toggleDevice('plug_living')}
                style={{ transition: 'all 0.3s' }}
              />
            )}
            
            {/* Label */}
            <text x="550" y="150" fontSize="16" fill="white" fontWeight="bold">Hallway</text>
          </g>

          {/* Decorative roof lines */}
          <line x1="50" y1="450" x2="0" y2="500" stroke="rgba(0,0,0,0.2)" strokeWidth="3" />
          <line x1="750" y1="280" x2="800" y2="330" stroke="rgba(0,0,0,0.2)" strokeWidth="3" />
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
