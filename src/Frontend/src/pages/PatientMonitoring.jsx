import { useState } from "react";

const API = "http://localhost:8000";

const MOCK_VISITS = [
  { date: "2024-06-15", tumor_detected: false, stage: null, tumor_size: 0.0, risk_score: 25, risk_level: "Low", confidence: 91 },
  { date: "2024-12-10", tumor_detected: true, stage: "Stage I", tumor_size: 1.2, risk_score: 55, risk_level: "Medium", confidence: 84 },
  { date: "2025-06-20", tumor_detected: true, stage: "Stage II", tumor_size: 2.1, risk_score: 68, risk_level: "High", confidence: 88 },
  { date: "2026-01-15", tumor_detected: true, stage: "Stage II", tumor_size: 2.3, risk_score: 72, risk_level: "High", confidence: 89 },
];

function StageBar({ visits }) {
  if (!visits.length) return null;
  const maxSize = Math.max(...visits.map((v) => v.tumor_size), 1);
  const maxRisk = Math.max(...visits.map((v) => v.risk_score), 1);
  const labels = visits.map((v) => v.date.slice(0, 7));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      {/* Tumor size chart */}
      <div className="card">
        <div className="card-title">Tumor Size Progression</div>
        <div className="card-sub">Track tumor growth over time (cm)</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 120, padding: "0 8px" }}>
          {visits.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 11, color: "var(--gray-500)", fontWeight: 500 }}>{v.tumor_size} cm</div>
              <div style={{ width: "100%", background: v.tumor_detected ? "#ef4444" : "#22c55e", borderRadius: "4px 4px 0 0", height: `${Math.max((v.tumor_size / maxSize) * 90, 4)}px`, transition: "height 0.5s" }} />
              <div style={{ fontSize: 10, color: "var(--gray-400)", textAlign: "center", lineHeight: 1.2 }}>{v.date.slice(0, 7)}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Risk score chart */}
      <div className="card">
        <div className="card-title">Risk Score History</div>
        <div className="card-sub">Risk assessment over visits (%)</div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 120, padding: "0 8px" }}>
          {visits.map((v, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 11, color: "var(--gray-500)", fontWeight: 500 }}>{v.risk_score}%</div>
              <div style={{ width: "100%", background: "var(--blue-500)", borderRadius: "4px 4px 0 0", height: `${Math.max((v.risk_score / 100) * 90, 4)}px`, transition: "height 0.5s" }} />
              <div style={{ fontSize: 10, color: "var(--gray-400)", textAlign: "center", lineHeight: 1.2 }}>{v.date.slice(0, 7)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function stageBadgeClass(stage) {
  if (!stage) return "badge-normal";
  return { "Stage I": "badge-stage1", "Stage II": "badge-stage2", "Stage III": "badge-stage3", "Stage IV": "badge-stage4" }[stage] || "badge-normal";
}

export default function PatientMonitoring() {
  const [pid, setPid] = useState("DEMO001");
  const [input, setInput] = useState("DEMO001");
  const [visits, setVisits] = useState(MOCK_VISITS);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/patient/${input}/history`);
      const data = await res.json();
      if (data.visits && data.visits.length > 0) {
        setVisits(data.visits);
        setPid(data.patient_id);
      } else {
        setVisits(MOCK_VISITS);
        setPid(input.toUpperCase());
      }
    } catch {
      setVisits(MOCK_VISITS);
      setPid(input.toUpperCase());
    }
    setLoading(false);
  };

  const latest = visits[visits.length - 1];
  const prev = visits[visits.length - 2];
  const sizeChange = latest && prev ? (latest.tumor_size - prev.tumor_size).toFixed(1) : 0;
  const riskChange = latest && prev ? (latest.risk_score - prev.risk_score).toFixed(1) : 0;
  const growing = latest?.tumor_detected && parseFloat(sizeChange) > 0;

  return (
    <div>
      <div className="page-header">
        <h2>Patient Monitoring Dashboard</h2>
        <p>Track tumor progression and treatment effectiveness</p>
      </div>

      {/* Search */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input className="form-input" style={{ maxWidth: 240 }} placeholder="Patient ID (e.g. DEMO001)" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && fetchHistory()} />
          <button className="btn btn-primary" onClick={fetchHistory} disabled={loading}>{loading ? "Loading..." : "Load History"}</button>
          <span style={{ fontSize: 13, color: "var(--gray-500)" }}>Currently viewing: <strong>{pid}</strong></span>
        </div>
      </div>

      {/* Progression Alert */}
      {growing && (
        <div className="alert alert-warning">
          ⚠ <strong>Tumor Progression Alert</strong> — Tumor size has increased by {sizeChange} cm since last visit. Immediate medical consultation recommended.
        </div>
      )}

      {/* Summary Metrics */}
      <div className="metric-grid" style={{ marginBottom: 20 }}>
        {[
          { label: "Total Visits", value: visits.length, sub: "Scans performed" },
          { label: "Current Status", value: latest?.stage || "Normal", sub: latest?.tumor_detected ? `Tumor size: ${latest.tumor_size} cm` : "No tumor detected" },
          { label: "Risk Trend", value: `${latest?.risk_score || 0}%`, sub: riskChange > 0 ? `↑ +${riskChange}% since last visit` : "Stable or improving" },
          { label: "AI Confidence", value: `${latest?.confidence || 0}%`, sub: "Latest scan accuracy" },
        ].map((m) => (
          <div className="metric-card" key={m.label}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value" style={{ fontSize: 24 }}>{m.value}</div>
            <div className="metric-sub">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ marginBottom: 20 }}>
        <StageBar visits={visits} />
      </div>

      {/* Visit Timeline */}
      <div className="card">
        <div className="card-title">Visit History Timeline</div>
        <div className="card-sub">Detailed progression across all scans</div>
        <div className="visit-timeline" style={{ marginTop: 16 }}>
          {visits.map((v, i) => (
            <div className="visit-item" key={i}>
              <div className="visit-number">{i + 1}</div>
              <div className="visit-content">
                <div className="visit-header">
                  <div className="visit-date">Visit #{i + 1} — {v.date}</div>
                  <span className={`badge ${v.tumor_detected ? stageBadgeClass(v.stage) : "badge-normal"}`}>
                    {v.tumor_detected ? v.stage : "Normal"}
                  </span>
                </div>
                <div className="visit-meta">
                  {[
                    ["Tumor Size", v.tumor_detected ? `${v.tumor_size} cm` : "None"],
                    ["Risk Score", `${v.risk_score}%`],
                    ["Risk Level", v.risk_level],
                    ["Detection", v.tumor_detected ? "Detected" : "Not Detected"],
                  ].map(([label, val]) => (
                    <div className="visit-meta-item" key={label}>
                      <div className="visit-meta-label">{label}</div>
                      <div className="visit-meta-value">{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
