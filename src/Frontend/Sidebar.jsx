
const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "new-scan", label: "New Scan", icon: "✚" },
  { id: "results", label: "Results", icon: "◎" },
  { id: "monitoring", label: "Patient Monitoring", icon: "⬡" },
  { id: "about", label: "About System", icon: "ℹ" },
];

export default function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1>AI HealthCare</h1>
        <p>Breast Cancer Detection</p>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div>AI Model v2.4.1</div>
        <div>3.5 – 8.5 GHz Microwave</div>
      </div>
    </aside>
  );
}
