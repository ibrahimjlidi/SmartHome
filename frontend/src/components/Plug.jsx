import React, { useState } from "react"
import axios from "axios"

export default function Plug({ device, onUpdate }) {
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    setLoading(true)
    try {
      const { data } = await axios.post(
        `http://localhost:5000/api/devices/${device.id}/control`,
        { action: "toggle" }
      )
      if (onUpdate) onUpdate(data.device)
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{background: device.state === "ON" ? "#cfe2ff" : "#f8f9fa", border: `2px solid ${device.state === "ON" ? "#0d6efd" : "#ddd"}`, padding: "20px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", transition: "all 0.3s ease"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px"}}>
        <h3 style={{margin: 0, color: "#333", fontSize: "18px"}}>{device.name}</h3>
        <span style={{background: device.state === "ON" ? "#0d6efd" : "#6c757d", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold"}}>
          {device.state}
        </span>
      </div>

      <div>
        <button style={{background: device.state === "ON" ? "#0d6efd" : "#6c757d", color: "white", border: "none", padding: "10px 20px", borderRadius: "6px", cursor: loading ? "not-allowed" : "pointer", fontSize: "14px", fontWeight: "bold", transition: "background 0.3s ease", opacity: loading ? 0.6 : 1, width: "100%", marginBottom: "15px"}} onClick={handleToggle} disabled={loading}>
          {loading ? "Processing..." : device.state === "ON" ? "🔌 Turn Off" : "🔌 Turn On"}
        </button>

        <div style={{marginTop: "15px"}}>
          <label style={{display: "block", marginBottom: "8px", fontSize: "13px", color: "#666"}}>
            Power Consumption:
          </label>
          <p style={{margin: 0, fontSize: "18px", fontWeight: "bold", color: "#0d6efd"}}>
            {device.power ? device.power.toFixed(2) : "0.00"}W
          </p>
        </div>
      </div>
    </div>
  )
}
