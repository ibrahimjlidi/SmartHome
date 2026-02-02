import React, { useState, useEffect } from 'react'
import FloorPlan from './components/FloorPlan'
import Dashboard from './components/Dashboard'
import HouseView from './components/HouseView'
import History from './components/History'
import Automations from './components/Automations'
import Alerts from './components/Alerts'
import EnergyAnalytics from './components/EnergyAnalytics'
import axios from 'axios'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('floorplan')
  const [alertCount, setAlertCount] = useState(0)

  useEffect(() => {
    const checkAlerts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/alerts/stats')
        setAlertCount(data.total)
      } catch (error) {
        console.error('Error checking alerts:', error)
      }
    }
    checkAlerts()
    const interval = setInterval(checkAlerts, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <nav style={{ 
        background: 'rgba(255,255,255,0.1)', 
        padding: '15px 20px', 
        backdropFilter: 'blur(10px)',
        display: 'flex',
        gap: '20px',
        borderBottom: '2px solid rgba(102, 126, 234, 0.3)',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <button
          onClick={() => setActiveTab('floorplan')}
          style={{
            background: activeTab === 'floorplan' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          🏠 Floor Plan
        </button>
        <button
          onClick={() => setActiveTab('house')}
          style={{
            background: activeTab === 'house' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          🏠 House View
        </button>
        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            background: activeTab === 'dashboard' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          📊 Dashboard
        </button>
        <button
          onClick={() => setActiveTab('energy')}
          style={{
            background: activeTab === 'energy' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          ⚡ Energy
        </button>
        <button
          onClick={() => setActiveTab('alerts')}
          style={{
            background: activeTab === 'alerts' ? (alertCount > 0 ? '#ff6b6b' : '#667eea') : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s',
            position: 'relative'
          }}
        >
          🚨 Alerts
          {alertCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: '#ff4444',
              color: 'white',
              borderRadius: '50%',
              width: '24px',
              height: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              {alertCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('history')}
          style={{
            background: activeTab === 'history' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          📋 History
        </button>
        <button
          onClick={() => setActiveTab('automations')}
          style={{
            background: activeTab === 'automations' ? '#667eea' : 'transparent',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: '0.3s'
          }}
        >
          ⚙️ Automations
        </button>
      </nav>

      {activeTab === 'floorplan' && <FloorPlan />}
      {activeTab === 'house' && <HouseView />}
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'energy' && <EnergyAnalytics />}
      {activeTab === 'alerts' && <Alerts />}
      {activeTab === 'history' && <History />}
      {activeTab === 'automations' && <Automations />}
    </div>
  )
}

export default App
