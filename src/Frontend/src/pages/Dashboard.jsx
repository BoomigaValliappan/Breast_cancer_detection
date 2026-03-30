import { useEffect, useState } from "react";

const API = "http://localhost:8000";

export default function Dashboard({ onNavigate }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${API}/api/dashboard`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData({
        total_scans: 1248, early_detections: 89,
        active_patients: 456, detection_rate: 94.2,
        model_version: "v2.4.1", frequency_range: "3.5 – 8.5 GHz",
        last_updated: "Jan 2026",
        recent_activity: [
          { patient_id: "PT#1234", time: "2 hours ago", result: "Normal", status: "normal" },
          { patient_id: "PT#1235", time: "5 hours ago", result: "Stage I Detected", status: "warning" },
          { patient_id: "PT#1236", time: "1 day ago", result: "Normal", status: "normal" },
          { patient_id: "PT#1237", time: "1 day ago", result: "Stage II Detected", status: "danger" },
        ]
      }));
  }, []);

  if (!data) return <div className="loading-text">Loading dashboard...</div>;

  const statusBadge = (status, result) => {
    const cls = status === "normal" ? "badge-normal" : status === "warning" ? "badge-stage1" : "badge-stage3";
    return <span className={`badge ${cls}`}>{result}</span>;
  };

  return (
    <div>
      <div className="page-header">
        <h2>Healthcare Dashboard</h2>
        <p>AI-powered breast cancer detection and monitoring system</p>
      </div>

      <div className="metric-grid">
        {[
          { label: "Total Scans", value: data.total_scans.toLocaleString(), sub: "+12% from last month", up: true },
          { label: "Early Detections", value: data.early_detections, sub: "+8% this quarter", up: true },
          { label: "Active Patients", value: data.active_patients, sub: "Under monitoring" },
          { label: "Detection Rate", value: `${data.detection_rate}%`, sub: "System accuracy", up: true },
        ].map((m) => (
          <div className="metric-card" key={m.label}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-sub ${m.up ? "up" : ""}`}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div className="two-col" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-title">Quick Actions</div>
          <div className="card-sub">Start a new patient assessment</div>
          <button className="btn btn-primary btn-full" onClick={() => onNavigate("new-scan")}>
            ✚ Start New Scan
          </button>
        </div>
        <div className="card">
          <div className="card-title">System Information</div>
          <div className="card-sub">Microwave imaging technology</div>
          {[
            ["Frequency Range", data.frequency_range],
            ["AI Model Version", data.model_version],
            ["Last Updated", data.last_updated],
          ].map(([k, v]) => (
            <div className="stat-row" key={k}>
              <span className="stat-key">{k}</span>
              <span className="stat-val" style={{ fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Recent Activity</div>
        <div className="card-sub">Latest scan results and patient updates</div>
        <div className="activity-list">
          {data.recent_activity.map((a, i) => (
            <div className="activity-item" key={i}>
              <div>
                <div className="activity-id">{a.patient_id}</div>
                <div className="activity-time">{a.time}</div>
              </div>
              {statusBadge(a.status, a.result)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
