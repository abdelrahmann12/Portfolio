import "./Experience.css"

export default function Experience() {
  return (
    <div className="exper">
      <div className="title">
        <p>My Training & Experience</p>
        <h2>Work Experience</h2>
      </div>
      <div className="cards">
        <div className="exp-card">
            <div className="date">
                Nov 2025 — May 2026
            </div>
            <div className="info">
                <h2>Frontend Training — Angular</h2>
                <p>Digital Egypt Pioneers Initiative (DEPI) — Online</p>
            </div>
            <ul>
                <li>Building modern, dynamic web applications using Angular for the Digital Egypt Pioneers Initiative.</li>
                <li>Developed responsive websites using Angular framework with Bootstrap, focusing on component-based architecture and dynamic UI.</li>
                <li>Delivered production-ready, dynamic and responsive web interfaces with clean, maintainable code.</li>
            </ul>
        </div>
      </div>
    </div>
  );
}
