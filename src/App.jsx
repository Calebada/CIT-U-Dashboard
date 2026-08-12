import { navLinks, quickActions, metrics, programs, updates } from './data'

function App() {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="logo-circle">C</div>
          <div>
            <p className="sidebar-title">CIT University</p>
            <p className="sidebar-subtitle">Student dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="sidebar-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="sidebar-card">
          <p className="card-heading">Waste insights</p>
          <p>Live metrics for recycling, collection routes, and operational performance.</p>
        </div>
      </aside>

      <main className="dashboard-main">
        <section className="hero-panel" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Waste Analytics</p>
            <h1>Track campus waste performance in one dashboard.</h1>
            <p>Monitor recycling rates, collection efficiency, and waste reduction trends across the university.</p>
            <div className="hero-actions">
              <button className="btn primary">Open Waste Analytics</button>
              <button className="btn secondary">View insights</button>
            </div>
          </div>

          <div className="hero-panels">
            {metrics.map((metric) => (
              <article key={metric.label} className="hero-stat">
                <span className="hero-stat-value">{metric.value}</span>
                <p>{metric.label}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-header">
            <div>
              <h2>Quick actions</h2>
              <p>Fast access to the most important student services.</p>
            </div>
          </div>

          <div className="action-grid">
            {quickActions.map((action) => (
              <article key={action.title} className="action-card">
                <div className="action-card-top">
                  <h3>{action.title}</h3>
                  <span className="badge">{action.badge}</span>
                </div>
                <p>{action.subtitle}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="waste">
          <div className="section-header">
            <div>
              <h2>Waste Analytics</h2>
              <p>Monitor waste collection trends, recycling rates, and operational efficiency across the campus.</p>
            </div>
            <a href="#" className="link-text">View analytics</a>
          </div>

          <div className="waste-grid">
            <article className="update-card">
              <h3>Recycling rate</h3>
              <p>72% of campus waste diverted from landfill.</p>
            </article>
            <article className="update-card">
              <h3>Collection efficiency</h3>
              <p>90% of bins serviced on schedule this week.</p>
            </article>
            <article className="update-card">
              <h3>Waste reduction</h3>
              <p>18% reduction in single-use plastics compared to last month.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
