import React, { useState, useEffect } from 'react';
import axios from 'axios';

function EnergyAnalytics() {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState(null);
  const [timeRange, setTimeRange] = useState(24);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnergyData();
    const interval = setInterval(fetchEnergyData, 30000);
    return () => clearInterval(interval);
  }, [timeRange]);

  const fetchEnergyData = async () => {
    try {
      setLoading(true);
      const [statsRes, historyRes] = await Promise.all([
        axios.get('http://localhost:5000/api/energy-stats'),
        axios.get(`http://localhost:5000/api/energy-history?hours=${timeRange}`)
      ]);
      setStats(statsRes.data);
      setHistory(historyRes.data);
    } catch (error) {
      console.error('Energy data fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getChartData = () => {
    if (!history || !history.data) return [];
    return history.data.map((item, idx) => ({
      x: idx,
      y: item.consumption,
      time: new Date(item.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }));
  };

  const chartData = getChartData();
  const maxConsumption = chartData.length > 0 ? Math.max(...chartData.map(d => d.y)) : 100;
  const chartHeight = 200;

  return (
    <div className="analytics-container" style={{ padding: '20px' }}>
      <h2>⚡ Energy Analytics</h2>

      {/* Current Stats */}
      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div className="stat-card" style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>Current Power Draw</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '10px' }}>
            {stats ? stats.currentPower.toFixed(0) : 0} W
          </div>
        </div>

        <div className="stat-card" style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          color: 'white',
          padding: '20px',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>Last Hour Consumption</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', marginTop: '10px' }}>
            {stats ? stats.hourlyConsumption.toFixed(2) : 0} Wh
          </div>
        </div>
      </div>

      {/* Top Consuming Devices */}
      {stats && stats.peakDevices.length > 0 && (
        <div className="peak-devices" style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Top Energy Consumers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {stats.peakDevices.map((device, idx) => (
              <div key={idx} style={{
                background: '#f5f5f5',
                padding: '12px',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontWeight: 500 }}>{device.name}</span>
                <span style={{ color: '#666' }}>{device.consumption.toFixed(2)} Wh</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Time Range Selector */}
      <div className="time-range-selector" style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        {[1, 6, 24, 7].map(hours => (
          <button
            key={hours}
            onClick={() => setTimeRange(hours)}
            style={{
              padding: '8px 16px',
              borderRadius: '5px',
              border: 'none',
              cursor: 'pointer',
              background: timeRange === hours ? '#667eea' : '#e0e0e0',
              color: timeRange === hours ? 'white' : '#333',
              fontWeight: 500,
              transition: 'all 0.3s'
            }}
          >
            {hours === 1 ? '1H' : hours === 7 ? '7D' : `${hours}H`}
          </button>
        ))}
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="energy-chart" style={{
          background: '#f9f9f9',
          padding: '20px',
          borderRadius: '10px',
          border: '1px solid #eee'
        }}>
          <h3 style={{ marginBottom: '15px' }}>Energy Consumption Trend</h3>
          <svg width="100%" height={chartHeight + 40} style={{ overflow: 'visible' }}>
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => (
              <line
                key={`grid-${idx}`}
                x1="40"
                y1={chartHeight - (chartHeight * ratio) + 20}
                x2="100%"
                y2={chartHeight - (chartHeight * ratio) + 20}
                stroke="#ddd"
                strokeDasharray="5,5"
                strokeWidth="1"
              />
            ))}

            {/* Y-axis labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => (
              <text
                key={`label-${idx}`}
                x="35"
                y={chartHeight - (chartHeight * ratio) + 25}
                textAnchor="end"
                fontSize="12"
                fill="#666"
              >
                {(maxConsumption * ratio).toFixed(0)}
              </text>
            ))}

            {/* Y-axis */}
            <line x1="40" y1="20" x2="40" y2={chartHeight + 20} stroke="#999" strokeWidth="2" />

            {/* X-axis */}
            <line x1="40" y1={chartHeight + 20} x2="100%" y2={chartHeight + 20} stroke="#999" strokeWidth="2" />

            {/* Data bars */}
            {chartData.map((point, idx) => {
              const barWidth = (100 - 5) / chartData.length;
              const barX = 40 + (barWidth * idx);
              const barHeight = (point.y / maxConsumption) * chartHeight;
              const barY = chartHeight - barHeight + 20;

              return (
                <g key={`bar-${idx}`}>
                  <rect
                    x={barX}
                    y={barY}
                    width={barWidth - 2}
                    height={barHeight}
                    fill="url(#gradient)"
                    opacity="0.8"
                    style={{ transition: 'all 0.3s' }}
                  />
                  {idx % Math.ceil(chartData.length / 6) === 0 && (
                    <text
                      x={barX + (barWidth - 2) / 2}
                      y={chartHeight + 35}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#666"
                    >
                      {point.time}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {loading && <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>Loading energy data...</div>}
    </div>
  );
}

export default EnergyAnalytics;
