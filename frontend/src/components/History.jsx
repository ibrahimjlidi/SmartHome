import React, { useState, useEffect } from "react"
import axios from "axios"

const API_URL = "http://localhost:5000/api"

export default function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchHistory()
  }, [page])

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/history?page=${page}`)
      setHistory(data.data)
      setLoading(false)
    } catch (error) {
      console.error("Error fetching history:", error)
    }
  }

  if (loading) return <div style={{ color: "white", padding: "20px" }}>Loading...</div>

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ color: "white", marginBottom: "20px" }}>📋 Device History</h2>
      <div style={{ background: "white", borderRadius: "10px", padding: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "2px solid #667eea" }}>
              <th style={{ textAlign: "left", padding: "10px" }}>Device</th>
              <th style={{ textAlign: "left", padding: "10px" }}>Action</th>
              <th style={{ textAlign: "left", padding: "10px" }}>State</th>
              <th style={{ textAlign: "left", padding: "10px" }}>Time</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "10px" }}>{item.deviceName}</td>
                <td style={{ padding: "10px" }}>{item.action}</td>
                <td style={{ padding: "10px" }}>
                  <small>{JSON.stringify(item.newState).substring(0, 30)}...</small>
                </td>
                <td style={{ padding: "10px", fontSize: "12px", color: "#999" }}>
                  {new Date(item.timestamp).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={() => setPage(Math.max(1, page - 1))}
          style={{ marginRight: "10px", padding: "8px 16px", borderRadius: "6px", border: "none", background: "#667eea", color: "white", cursor: "pointer" }}
        >
          Previous
        </button>
        <span style={{ color: "white", margin: "0 10px" }}>Page {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          style={{ marginLeft: "10px", padding: "8px 16px", borderRadius: "6px", border: "none", background: "#667eea", color: "white", cursor: "pointer" }}
        >
          Next
        </button>
      </div>
    </div>
  )
}
