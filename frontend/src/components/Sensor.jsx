import React from "react"

export default function Sensor({ device }) {
  const isTempSensor = device.type === 'temperature'
  const isHumiditySensor = device.type === 'humidity'

  let value = device.value
  let unit = ''
  let icon = '📊'

  if (isTempSensor) {
    unit = '°C'
    icon = '🌡️'
  } else if (isHumiditySensor) {
    unit = '%'
    icon = '💧'
  }

  return (
    <div style={{
      background: 'white',
      border: '2px solid #17a2b8',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>
          {icon} {device.name}
        </h3>
        <span style={{
          background: '#17a2b8',
          color: 'white',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          Live
        </span>
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <p style={{ margin: 0, fontSize: '36px', fontWeight: 'bold', color: '#17a2b8' }}>
          {typeof value === 'number' ? value.toFixed(1) : value}
          <span style={{ fontSize: '20px', marginLeft: '5px' }}>{unit}</span>
        </p>
        <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#999' }}>
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>

      <div style={{ marginTop: '15px', padding: '10px', background: '#f0f0f0', borderRadius: '6px' }}>
        <small style={{ color: '#666' }}>ID: {device.id}</small>
      </div>
    </div>
  )
}
