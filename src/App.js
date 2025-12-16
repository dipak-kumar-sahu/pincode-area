import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [pincode, setPincode] = useState("");
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark mode to body dataset
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  async function fetchAreas(pin) {
    if (!/^[1-9][0-9]{5}$/.test(pin)) return;
    setLoading(true);
    setError("");
    setAreas([]);

    try {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();
      const record = data[0];

      if (record.Status === "Success") {
        setAreas(record.PostOffice || []);
      } else {
        setError("No areas found for this pincode.");
      }
    } catch (err) {
      setError("Failed to fetch data.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>📍 Pincode Area Finder</h2>
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: "none",
            border: "1px solid #999",
            borderRadius: 8,
            padding: "6px 12px",
            cursor: "pointer",
          }}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <input
        type="text"
        placeholder="Enter 6-digit PIN"
        maxLength={6}
        value={pincode}
        onChange={(e) => {
          const value = e.target.value.replace(/\\D/g, "");
          setPincode(value);
          if (value.length === 6) fetchAreas(value);
        }}
      />

      {loading && <p>Loading areas...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {areas.length > 0 && (
        <ul>
          {areas.map((area, index) => (
            <li key={index}>
              <strong>{area.Name}</strong> — {area.District}, {area.State}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
