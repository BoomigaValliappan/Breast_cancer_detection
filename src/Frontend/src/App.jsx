import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import NewScan from "./pages/NewScan";
import Results from "./pages/Results";
import PatientMonitoring from "./pages/PatientMonitoring";
import AboutSystem from "./pages/AboutSystem";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [scanResult, setScanResult] = useState(null);

  const navigate = (p) => setPage(p);

  const handleScanComplete = (result) => {
    setScanResult(result);
    setPage("results");
  };

  return (
    <div className="app-layout">
      <Sidebar currentPage={page} onNavigate={navigate} />
      <main className="main-content">
        {page === "dashboard" && <Dashboard onNavigate={navigate} />}
        {page === "new-scan" && <NewScan onScanComplete={handleScanComplete} />}
        {page === "results" && <Results result={scanResult} onNavigate={navigate} />}
        {page === "monitoring" && <PatientMonitoring />}
        {page === "about" && <AboutSystem />}
      </main>
    </div>
  );
}
