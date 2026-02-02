import React, { useState, useEffect } from "react"
import axios from "axios"

const API_URL = "http://localhost:5000/api"

export default function Automations() {
  const [automations, setAutomations] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    trigger: { type: "time", condition: {} },
    actions: []
  })

  useEffect(() => {
    fetchAutomations()
  }, [])

  const fetchAutomations = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/automations`)
      setAutomations(data)
    } catch (error) {
      console.error("Error fetching automations:", error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/automations`, formData)
      setFormData({ name: "", description: "", trigger: { type: "time", condition: {} }, actions: [] })
      setShowForm(false)
      fetchAutomations()
    } catch (error) {
      console.error("Error creating automation:", error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/automations/${id}`)
      fetchAutomations()
    } catch (error) {
      console.error("Error deleting automation:", error)
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ color: "white" }}>⚙️ Automations</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ padding: "10px 20px", borderRadius: "6px", border: "none", background: "#28a745", color: "white", cursor: "pointer", fontWeight: "bold" }}
        >
          + New Automation
        </button>
      </div>

      {showForm && (
        <div style={{ background: "white", padding: "25px", borderRadius: "10px", marginBottom: "30px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Automation Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Morning Lights"
                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ddd" }}
                required
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe what this automation does"
                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ddd", minHeight: "60px" }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Trigger Type</label>
              <select
                value={formData.trigger.type}
                onChange={(e) => setFormData({ ...formData, trigger: { ...formData.trigger, type: e.target.value } })}
                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ddd" }}
              >
                <option value="time">Time-based</option>
                <option value="device_state">Device State</option>
                <option value="sensor_value">Sensor Value</option>
                <option value="schedule">Schedule</option>
              </select>
            </div>

            <button
              type="submit"
              style={{ padding: "10px 30px", borderRadius: "6px", border: "none", background: "#667eea", color: "white", cursor: "pointer", fontWeight: "bold" }}
            >
              Create Automation
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              style={{ marginLeft: "10px", padding: "10px 30px", borderRadius: "6px", border: "1px solid #ddd", background: "white", cursor: "pointer" }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
        {automations.map((auto) => (
          <div key={auto._id} style={{ background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "10px" }}>
              <h3 style={{ margin: 0, color: "#333" }}>{auto.name}</h3>
              <span style={{ background: auto.enabled ? "#28a745" : "#dc3545", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>
                {auto.enabled ? "Enabled" : "Disabled"}
              </span>
            </div>
            <p style={{ margin: "10px 0", color: "#666", fontSize: "14px" }}>{auto.description}</p>
            <p style={{ margin: "10px 0", fontSize: "12px", color: "#999" }}>
              Trigger: <strong>{auto.trigger.type}</strong>
            </p>
            <button
              onClick={() => handleDelete(auto._id)}
              style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "#dc3545", color: "white", cursor: "pointer", fontSize: "12px", marginTop: "10px" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {automations.length === 0 && !showForm && (
        <div style={{ background: "white", padding: "40px", borderRadius: "10px", textAlign: "center", color: "#999" }}>
          <p>No automations created yet. Click "New Automation" to create one!</p>
        </div>
      )}
    </div>
  )
}
