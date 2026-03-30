export default function AboutSystem() {
  const features = [
    { icon: "📡", title: "Microwave Imaging AI", desc: "Frequency-adaptive imaging from 3.5–8.5 GHz based on breast density for optimal penetration and resolution." },
    { icon: "🧠", title: "CNN Deep Learning", desc: "Multi-layer convolutional neural network trained on microwave scan data for accurate tumor detection and staging." },
    { icon: "📊", title: "Risk Scoring Engine", desc: "Composite clinical risk model combining age, density, family history, symptoms, and lifestyle factors." },
    { icon: "📈", title: "Progression Tracking", desc: "Longitudinal patient monitoring tracking tumor size, stage changes, and risk evolution across visits." },
    { icon: "🔍", title: "Explainable AI", desc: "Transparent result explanation showing which clinical factors contributed most to each prediction." },
    { icon: "📄", title: "Medical PDF Reports", desc: "Downloadable clinical-grade PDF reports with patient info, scan results, staging, and recommendations." },
  ];

  return (
    <div>
      <div className="about-hero">
        <h2>AI HealthCare</h2>
        <p>Microwave Imaging-Based Breast Cancer Detection System</p>
        <p style={{ marginTop: 12, opacity: 0.7, fontSize: 13 }}>AI Model v2.4.1 · Frequency Range 3.5–8.5 GHz · Last Updated Jan 2026</p>
      </div>

      <div className="page-header">
        <h2>System Features</h2>
        <p>Advanced AI capabilities for early breast cancer detection</p>
      </div>

      <div className="feature-grid" style={{ marginBottom: 24 }}>
        {features.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-desc">{f.desc}</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title">Detection Workflow</div>
          <div className="card-sub">How the AI processes each scan</div>
          {[
            ["1", "Patient assessment form — clinical features collected"],
            ["2", "Breast density → frequency selection (3.5/6.0/8.5 GHz)"],
            ["3", "CNN processes image + features jointly"],
            ["4", "Tumor detection binary classification"],
            ["5", "Stage classification: I / II / III / IV"],
            ["6", "Risk scoring + recommendation generation"],
            ["7", "PDF report with explainability output"],
          ].map(([n, step]) => (
            <div key={n} style={{ display: "flex", gap: 12, marginBottom: 10, alignItems: "flex-start" }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--blue-100)", color: "var(--blue-700)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, flexShrink: 0, marginTop: 1 }}>{n}</div>
              <div style={{ fontSize: 13, color: "var(--gray-700)" }}>{step}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">Technical Specifications</div>
          <div className="card-sub">Model and system details</div>
          {[
            ["CNN Architecture", "Multi-branch (image + tabular)"],
            ["Image Input", "64×64 grayscale, normalized"],
            ["Feature Inputs", "Age, frequency, signal, BMI, risk flags"],
            ["Detection Output", "Binary (Tumor / No Tumor)"],
            ["Stage Output", "4-class (Stage I–IV)"],
            ["Risk Scoring", "Weighted clinical formula"],
            ["PDF Generation", "ReportLab (A4 format)"],
            ["Backend", "FastAPI + PyTorch"],
            ["Frontend", "React + Vite"],
          ].map(([k, v]) => (
            <div className="stat-row" key={k}>
              <span className="stat-key">{k}</span>
              <span className="stat-val" style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="alert alert-warning" style={{ marginTop: 20 }}>
        ⚕ <strong>Medical Disclaimer:</strong> This system is a research prototype for demonstration purposes. Results are AI-generated and must not be used as a substitute for professional medical diagnosis. Always consult a qualified healthcare provider.
      </div>
    </div>
  );
}
