
const API = "http://localhost:8000";

function riskClass(level) {
  return level === "Low" ? "badge-low" : level === "High" ? "badge-high" : "badge-medium";
}
function stageClass(stage) {
  if (!stage) return "badge-normal";
  const s = { "Stage I": "badge-stage1", "Stage II": "badge-stage2", "Stage III": "badge-stage3", "Stage IV": "badge-stage4" };
  return s[stage] || "badge-normal";
}

export default function Results({ result, onNavigate }) {
  if (!result) return (
    <div>
      <div className="page-header"><h2>Analysis Results</h2><p>No results yet.</p></div>
      <div className="alert alert-info">Please run a new scan first.</div>
      <button className="btn btn-primary" onClick={() => onNavigate("new-scan")}>Start New Scan</button>
    </div>
  );

  const r = result;
  const detected = r.tumor_detected;

  const downloadPDF = async () => {
    try {
      const res = await fetch(`${API}/api/report/pdf`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r),
      });
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `report_${r.patient_id}.pdf`; a.click();
    } catch {
      alert("PDF download failed. Make sure backend is running.");
    }
  };

  return (
    <div>
      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h2>Analysis Results</h2>
          <p>Patient {r.patient_id} — {r.date}</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-secondary" onClick={downloadPDF}>↓ Download PDF</button>
          <button className="btn btn-primary" onClick={() => onNavigate("new-scan")}>New Scan</button>
        </div>
      </div>

      {/* Detection Banner */}
      <div className={detected ? "result-detected" : "result-normal"}>
        <div className="result-title" style={{ color: detected ? "var(--red-600)" : "var(--green-600)" }}>
          {detected ? "⚠ Tumor Detected" : "✓ No Tumor Detected"}
        </div>
        <div className="result-sub" style={{ color: detected ? "#dc2626" : "#16a34a" }}>
          {detected ? `Cancer ${r.stage} · Tumor Size: ${r.tumor_size} cm · ${r.tumor_type}` : "Normal result — No malignancy identified"}
        </div>
      </div>

      <div className="two-col" style={{ marginBottom: 20 }}>
        {/* Scan image */}
        <div className="card">
          <div className="card-title">Scan Image</div>
          <div className="card-sub">Uploaded microwave breast scan</div>
          {r.scan_image ? (
            <img src={`data:image/png;base64,${r.scan_image}`} alt="Scan" style={{ width: "100%", borderRadius: 8, maxHeight: 260, objectFit: "cover" }} />
          ) : (
            <div style={{ background: "var(--gray-100)", borderRadius: 8, height: 180, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gray-400)" }}>No image</div>
          )}
        </div>

        {/* Metrics */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="three-col">
            {[
              { label: "Risk Score", value: `${r.risk_score}%`, sub: `Risk Level: ${r.risk_level}`, color: r.risk_level === "High" ? "var(--red-600)" : r.risk_level === "Medium" ? "var(--amber-600)" : "var(--green-600)", prog: r.risk_score, progClass: r.risk_level === "High" ? "progress-red" : r.risk_level === "Medium" ? "progress-amber" : "progress-green" },
              { label: "AI Confidence", value: `${r.confidence}%`, sub: "Detection accuracy", color: "var(--green-600)", prog: r.confidence, progClass: "progress-green" },
              { label: "Frequency", value: `${r.frequency}`, sub: `GHz · Signal: ${r.signal_strength} dB`, color: "var(--blue-600)", prog: (r.frequency / 10) * 100, progClass: "progress-blue" },
            ].map((m) => (
              <div className="card" key={m.label} style={{ padding: "14px 16px" }}>
                <div style={{ fontSize: 12, color: "var(--gray-500)", marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: m.color }}>{m.value}</div>
                <div style={{ fontSize: 11, color: "var(--gray-400)", marginBottom: 6 }}>{m.sub}</div>
                <div className="progress-wrap"><div className={`progress-fill ${m.progClass}`} style={{ width: `${Math.min(m.prog, 100)}%` }} /></div>
              </div>
            ))}
          </div>

          {/* Patient Details */}
          <div className="card">
            <div className="card-title">Patient Details</div>
            {[
              ["Patient ID", r.patient_id],
              ["Age / Gender", `${r.age} / ${r.gender}`],
              ["BMI", r.bmi || "—"],
              ["Breast Density", r.breast_density],
              ["Stage", r.stage || "N/A"],
              ["Scan Quality", r.scan_quality],
            ].map(([k, v]) => (
              <div className="stat-row" key={k}>
                <span className="stat-key">{k}</span>
                <span className="stat-val">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="two-col" style={{ marginBottom: 20 }}>
        {/* Recommendation */}
        <div className="card">
          <div className="card-title">AI Recommendation</div>
          <div className="card-sub">Based on risk profile and detection result</div>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <span className={`badge ${riskClass(r.risk_level)}`}>{r.risk_level} Risk</span>
            {r.stage && <span className={`badge ${stageClass(r.stage)}`}>{r.stage}</span>}
          </div>
          <div style={{ fontSize: 14, color: "var(--gray-700)", lineHeight: 1.7, background: detected ? "var(--red-50)" : "var(--green-50)", padding: "12px 14px", borderRadius: 8, border: `1px solid ${detected ? "#fecaca" : "#bbf7d0"}` }}>
            {r.recommendation}
          </div>
        </div>

        {/* Explainability */}
        <div className="card">
          <div className="card-title">Explainable AI</div>
          <div className="card-sub">Why this result? Contributing factors:</div>
          <div className="factor-list">
            {(r.explainability || []).map((f, i) => (
              <div className="factor-item" key={i}>
                <div className="factor-dot" />
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Microwave Imaging Details */}
      <div className="card">
        <div className="card-title">Microwave Imaging Insights</div>
        <div className="card-sub">Technical parameters used during analysis</div>
        <div className="three-col">
          {[
            { label: "Frequency Used", value: `${r.frequency} GHz`, icon: "📡" },
            { label: "Signal Strength", value: `${r.signal_strength} dB`, icon: "📶" },
            { label: "Scan Quality", value: r.scan_quality, icon: "✓" },
          ].map((m) => (
            <div key={m.label} style={{ background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: 8, padding: "14px 16px", textAlign: "center" }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{m.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "var(--blue-700)" }}>{m.value}</div>
              <div style={{ fontSize: 12, color: "var(--blue-600)", marginTop: 4 }}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: "10px 14px", background: "var(--gray-50)", borderRadius: 8, fontSize: 12, color: "var(--gray-500)" }}>
          ⚕ Disclaimer: This AI-generated result is for screening purposes only and does not constitute a medical diagnosis. Always consult a qualified healthcare professional.
        </div>
      </div>
    </div>
  );
}
