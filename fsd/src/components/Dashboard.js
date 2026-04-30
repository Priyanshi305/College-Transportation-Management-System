function Dashboard() {
  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div className="container">
          <h1>College Transportation System</h1>
          <p className="muted">Manage passengers, vehicles, routes, and payments efficiently.</p>
          <div className="dashboard-hero-actions">
            <button className="btn-gradient">Get Started</button>
            <button className="btn-outline">View Reports</button>
          </div>
        </div>
      </section>

      <section className="container dashboard-section">
        <div className="grid grid-3">
          <div className="card dashboard-card">
            <div className="badge">Passengers</div>
            <h3>Registrations</h3>
            <p className="muted">Register new passengers and manage existing profiles.</p>
          </div>
          <div className="card dashboard-card">
            <div className="badge">Operations</div>
            <h3>Vehicles & Routes</h3>
            <p className="muted">Assign vehicles, plan routes, and monitor schedules.</p>
          </div>
          <div className="card dashboard-card">
            <div className="badge">Finance</div>
            <h3>Payments</h3>
            <p className="muted">Track fees, dues, and payment confirmations.</p>
          </div>
        </div>

        <ul className="dashboard-list">
          <li>✔ Register new passengers and employees</li>
          <li>✔ Assign vehicles and routes</li>
          <li>✔ Track payments and registrations</li>
        </ul>
      </section>
    </div>
  );
}
export default Dashboard;
