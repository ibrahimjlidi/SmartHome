import React, { useState, useEffect } from "react"
import axios from "axios"

const API_URL = "http://localhost:5000/api"

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [stats, setStats] = useState({ total: 0, critical: 0, warning: 0 })
  const [settings, setSettings] = useState([])
  const [showSettings, setShowSettings] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAlerts()
    fetchStats()
    fetchSettings()
    const interval = setInterval(() => {
      fetchAlerts()
      fetchStats()
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const fetchAlerts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/alerts?status=active`)
      setAlerts(data)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching alerts:", error)
    }
  }

  const fetchStats = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/alerts/stats`)
      setStats(data)
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const fetchSettings = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/alert-settings`)
      setSettings(data)
    } catch (error) {
      console.error("Error fetching settings:", error)
    }
  }

  const resolveAlert = async (alertId) => {
    try {
      await axios.patch(`${API_URL}/alerts/${alertId}/resolve`, { action: 'manual' })
      fetchAlerts()
      fetchStats()
    } catch (error) {
      console.error("Error resolving alert:", error)
    }
  }

  const updateSetting = async (settingId, updates) => {
    try {
      await axios.put(`${API_URL}/alert-settings/${settingId}`, updates)
      fetchSettings()
    } catch (error) {
      console.error("Error updating setting:", error)
    }
  }

  if (loading) return <div style={{ color: 'white', padding: '40px', textAlign: 'center' }}>Loading alerts...</div>

  return (
    <div style={{ padding: '30px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '28px' }}>🚨 Security Alerts</h1>
        <button
          onClick={() => setShowSettings(!showSettings)}
          style={{
            padding: '10px 20px',
            borderRadius: '6px',
            border: 'none',
            background: '#667eea',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          ⚙️ Settings
        </button>
      </div>

      {/* Alert Statistics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>{stats.critical}</div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginTop: '5px' }}>Critical Alerts</div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #ffa502 0%, #ffb84d 100%)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(255, 165, 2, 0.3)'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>{stats.warning}</div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginTop: '5px' }}>Warnings</div>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '20px',
          borderRadius: '10px',
          textAlign: 'center',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>{stats.total}</div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginTop: '5px' }}>Total Active</div>
        </div>
      </div>

      {/* Alert Settings */}
      {showSettings && (
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '10px',
          marginBottom: '30px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#333' }}>Alert Thresholds Configuration</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {settings.map((setting) => (
              <div key={setting._id} style={{
                border: '1px solid #ddd',
                padding: '15px',
                borderRadius: '8px',
                background: '#f9f9f9'
              }}>
                <h4 style={{ margin: '0 0 15px 0', color: '#333' }}>
                  {setting.type === 'temperature' ? '🌡️ Temperature' : '💧 Humidity'}
                </h4>

                <div style={{ marginBottom: '10px' }}>
                  <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    Max Threshold
                  </label>
                  <input
                    type="number"
                    value={setting.maxThreshold}
                    onChange={(e) => updateSetting(setting._id, { maxThreshold: parseFloat(e.target.value) })}
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: '4px',
                      border: '1px solid #ddd'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    Min Threshold
                  </label>
                  <input
                    type="number"
                    value={setting.minThreshold}
                    onChange={(e) => updateSetting(setting._id, { minThreshold: parseFloat(e.target.value) })}
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: '4px',
                      border: '1px solid #ddd'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '5px' }}>
                    Severity
                  </label>
                  <select
                    value={setting.severity}
                    onChange={(e) => updateSetting(setting._id, { severity: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '8px',
                      borderRadius: '4px',
                      border: '1px solid #ddd'
                    }}
                  >
                    <option value="info">Info</option>
                    <option value="warning">Warning</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setShowSettings(false)}
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              borderRadius: '6px',
              border: 'none',
              background: '#667eea',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Close
          </button>
        </div>
      )}

      {/* Active Alerts List */}
      <div>
        <h2 style={{ color: 'white', marginBottom: '20px', fontSize: '20px' }}>Active Alerts</h2>
        {alerts.length === 0 ? (
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '10px',
            textAlign: 'center',
            color: '#666'
          }}>
            ✅ All systems normal! No active alerts.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '15px' }}>
            {alerts.map((alert) => (
              <div key={alert._id} style={{
                background: alert.severity === 'critical' ? 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)' : 'linear-gradient(135deg, #ffa502 0%, #ffb84d 100%)',
                padding: '20px',
                borderRadius: '10px',
                color: 'white',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '5px' }}>
                    {alert.title}
                  </div>
                  <div style={{ fontSize: '14px', opacity: 0.9 }}>
                    {alert.message}
                  </div>
                  <div style={{ fontSize: '12px', opacity: 0.8, marginTop: '8px' }}>
                    {alert.room ? `📍 ${alert.room} | ` : ''}📱 {alert.deviceName} | ⏰ {new Date(alert.createdAt).toLocaleTimeString()}
                  </div>
                </div>
                <button
                  onClick={() => resolveAlert(alert._id)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '6px',
                    border: 'none',
                    background: 'rgba(255,255,255,0.3)',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    whiteSpace: 'nowrap',
                    marginLeft: '20px',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.5)'}
                  onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
                >
                  ✓ Resolve
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
