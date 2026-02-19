import React, { useState, useEffect } from "react";

function App() {
  const [doctorName, setDoctorName] = useState("");
  const [hospital, setHospital] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [interactions, setInteractions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://127.0.0.1:8000/interactions";

  const fetchInteractions = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setInteractions(data);
  };

  useEffect(() => {
    fetchInteractions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { doctor_name: doctorName, hospital, discussion };

    if (editingId) {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setEditingId(null);
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setDoctorName("");
    setHospital("");
    setDiscussion("");
    fetchInteractions();
  };

  const handleEdit = (interaction) => {
    setDoctorName(interaction.doctor_name);
    setHospital(interaction.hospital);
    setDiscussion(interaction.discussion);
    setEditingId(interaction.id);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchInteractions();
  };

  // Styles
  const containerStyle = {
    maxWidth: "900px",
    margin: "40px auto",
    fontFamily: "'Inter', sans-serif",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const buttonStyle = {
    padding: "10px 15px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
    width: "200px",
    alignSelf: "flex-start",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "30px",
  };

  const thStyle = {
    border: "1px solid #ddd",
    padding: "12px",
    backgroundColor: "#4CAF50",
    color: "white",
  };

  const tdStyle = {
    border: "1px solid #ddd",
    padding: "12px",
    verticalAlign: "top",
  };

  const actionButtonStyle = {
    padding: "5px 10px",
    marginRight: "5px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

// Copy follow-up message
const copyFollowup = (text) => {
  navigator.clipboard.writeText(text);
  alert("Follow-up message copied!");
};


  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Doctor Interaction CRM
      </h2>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          type="text"
          placeholder="Doctor Name"
          value={doctorName}
          onChange={(e) => setDoctorName(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          type="text"
          placeholder="Hospital"
          value={hospital}
          onChange={(e) => setHospital(e.target.value)}
          required
        />
        <textarea
          style={{ ...inputStyle, height: "80px" }}
          placeholder="Discussion"
          value={discussion}
          onChange={(e) => setDiscussion(e.target.value)}
          required
        />
        <button style={buttonStyle} type="submit">
          {editingId ? "Update Interaction" : "Log Interaction"}
        </button>
      </form>

      <h3 style={{ marginTop: "40px" }}>Log of Interactions</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Doctor</th>
            <th style={thStyle}>Hospital</th>
            <th style={thStyle}>Discussion</th>
            <th style={thStyle}>Follow-up</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {interactions.map((interaction) => (
            <tr key={interaction.id}>
              <td style={tdStyle}>{interaction.id}</td>
              <td style={tdStyle}>{interaction.doctor_name}</td>
              <td style={tdStyle}>{interaction.hospital}</td>
              <td style={tdStyle}>{interaction.discussion}</td>
              <td style={tdStyle}>{interaction.followup}</td>
              <td style={tdStyle}>
                <button
                  style={{ ...actionButtonStyle, backgroundColor: "#2196F3", color: "white" }}
                  onClick={() => handleEdit(interaction)}
                >
                  Edit
                </button>
                <button
                  style={{ ...actionButtonStyle, backgroundColor: "#f44336", color: "white" }}
                  onClick={() => handleDelete(interaction.id)}
                >
                  Delete
                </button>

                <td style={tdStyle}>
                 <button
    style={{ ...actionButtonStyle, backgroundColor: "#ff9800", color: "white" }}
    onClick={() => copyFollowup(interaction.followup)}
  >
    Copy Follow-up
  </button>  
</td>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;




