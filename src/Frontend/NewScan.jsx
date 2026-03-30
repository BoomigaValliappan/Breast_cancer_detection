
import { useState, useRef } from "react";

const API = "http://localhost:8000";

const SAMPLE = {
  patient_id: "PT2026001", age: "45", gender: "Female",
  weight: "68", bmi: "25", breast_density: "Medium",
  breast_type: "Mixed", family_history: true, prev_cancer: false,
  hormonal: false, smoking: false, alcohol: false,
  lump: true, pain: false, skin_changes: false,
};

export default function NewScan({ onScanComplete }) {
  const [form, setForm] = useState({
    patient_id: "", age: "", gender: "Female", weight: "", bmi: "",
    breast_density: "Medium", breast_type: "Mixed",
    family_history: false, prev_cancer: false, hormonal: false,
    smoking: false, alcohol: false, lump: false, pain: false, skin_changes: false,
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const toggle = (k) => setForm((f) => ({ ...f, [k]: !f[k] }));

  const loadSample = () => {
    setForm((f) => ({ ...f, ...SAMPLE }));
  };

  const handleFile = (file) => {
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async () => {
    if (!form.patient_id || !form.age) { setError("Patient ID and Age are required."); return; }
    if (!image) { setError("Please upload a breast scan image."); return; }
    setError("");
    setLoading(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("image", image);

    try {
      const res = await fetch(`${API}/api/analyze`, { method: "POST", body: fd });
      if (!res.ok) throw new Error("Analysis failed");
      const data = await res.json();
      onScanComplete(data);
    } catch (e) {
      setError("Analysis failed. Make sure the backend is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm({
      patient_id: "", age: "", gender: "Female", weight: "", bmi: "",
      breast_density: "Medium", breast_type: "Mixed",
      family_history: false, prev_cancer: false, hormonal: false,
      smoking: false, alcohol: false, lump: false, pain: false, skin_changes: false,
    });
    setImage(null); setPreview(null); setError("");
  };

  return (
    <div>
      {loading && (
        <div className="loading-overlay">
          <div className="spinner" />
          <div className="loading-text">Analyzing with AI...</div>
          <div className="loading-sub">Running CNN model on microwave scan data</div>
        </div>
      )}

      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h2>New Patient Scan</h2>
          <p>Complete patient assessment and upload breast scan image</p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-secondary" onClick={loadSample}>Load Sample Data</button>
          <button className="btn btn-secondary" onClick={reset}>Reset Form</button>
        </div>
      </div>

      {error && <div className="alert alert-danger">⚠ {error}</div>}

      <div className="scan-layout">
        {/* LEFT: Forms */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Personal Info */}
          <div className="card">
            <div className="card-title">Personal Information</div>
            <div className="card-sub">Basic patient details</div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Patient ID <span>*</span></label>
                <input className="form-input" placeholder="e.g. PT2026001" value={form.patient_id} onChange={(e) => set("patient_id", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Age <span>*</span></label>
                <input className="form-input" type="number" placeholder="e.g. 45" value={form.age} onChange={(e) => set("age", e.target.value)} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-select" value={form.gender} onChange={(e) => set("gender", e.target.value)}>
                  <option>Female</option><option>Male</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Weight (kg)</label>
                <input className="form-input" type="number" placeholder="e.g. 68" value={form.weight} onChange={(e) => set("weight", e.target.value)} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">BMI</label>
                <input className="form-input" type="number" placeholder="e.g. 25" value={form.bmi} onChange={(e) => set("bmi", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Breast Density <span>*</span></label>
                <select className="form-select" value={form.breast_density} onChange={(e) => set("breast_density", e.target.value)}>
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Breast Type</label>
              <select className="form-select" value={form.breast_type} onChange={(e) => set("breast_type", e.target.value)}>
                <option>Fatty</option><option>Mixed</option><option>Dense</option>
              </select>
            </div>
            <div className="alert alert-info" style={{ margin: 0 }}>
              ℹ Microwave frequency will be auto-selected: Low→3.5 GHz · Medium→6.0 GHz · High→8.5 GHz
            </div>
          </div>

          {/* Risk Factors */}
          <div className="card">
            <div className="card-title">Risk Factors</div>
            <div className="card-sub">Medical history and lifestyle factors</div>
            <div className="checkbox-group">
              {[
                ["family_history", "Family history of breast cancer"],
                ["prev_cancer", "Previous cancer history"],
                ["hormonal", "Hormonal therapy usage"],
                ["smoking", "Smoking habits"],
                ["alcohol", "Alcohol consumption"],
              ].map(([k, label]) => (
                <div className="checkbox-item" key={k}>
                  <input type="checkbox" id={k} checked={form[k]} onChange={() => toggle(k)} />
                  <label htmlFor={k}>{label}</label>
                </div>
              ))}
            </div>
          </div>

          {/* Symptoms */}
          <div className="card">
            <div className="card-title">Symptoms</div>
            <div className="card-sub">Current symptoms and observations</div>
            <div className="checkbox-group">
              {[
                ["lump", "Lump detected in breast"],
                ["pain", "Pain or swelling present"],
                ["skin_changes", "Skin changes observed"],
              ].map(([k, label]) => (
                <div className="checkbox-item" key={k}>
                  <input type="checkbox" id={k} checked={form[k]} onChange={() => toggle(k)} />
                  <label htmlFor={k}>{label}</label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Upload + Analyze */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div className="card-title">Scan Image Upload</div>
            <div className="card-sub">Upload breast scan image (JPEG/PNG)</div>
            {!preview ? (
              <div
                className={`upload-zone ${dragging ? "active" : ""}`}
                onClick={() => fileRef.current.click()}
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <div className="upload-icon">↑</div>
                <div className="upload-text">Click to upload or drag and drop</div>
                <div className="upload-hint">JPEG, PNG up to 10MB</div>
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files[0])} />
              </div>
            ) : (
              <div style={{ position: "relative" }}>
                <img src={preview} alt="Scan preview" className="upload-preview" />
                <button className="btn btn-secondary" style={{ marginTop: 10, width: "100%" }} onClick={() => { setImage(null); setPreview(null); }}>
                  Remove image
                </button>
              </div>
            )}
          </div>

          <button className="btn btn-primary btn-full" onClick={handleSubmit} disabled={loading}>
            {loading ? "Analyzing..." : "▶ Run Analysis"}
          </button>

          <div className="card" style={{ fontSize: 12, color: "var(--gray-500)", lineHeight: 1.7 }}>
            <strong style={{ color: "var(--gray-700)" }}>How it works</strong><br />
            1. Fill patient details<br />
            2. Upload scan image<br />
            3. AI analyzes with CNN model<br />
            4. Review results & download PDF
          </div>
        </div>
      </div>
    </div>
  );
}
