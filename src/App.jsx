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
          <p className="card-heading">Campus updates</p>
          <p>Announcements, enrollment schedules, and student services in one place.</p>
        </div>
      </aside>

      <main className="dashboard-main">
        <section className="hero-panel" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Welcome back</p>
            <h1>Everything at CIT University built around your success.</h1>
            <p>Connect to enrollment tools, academic programs, news, and support services from a central student dashboard.</p>
            <div className="hero-actions">
              <button className="btn primary">Enroll now</button>
              <button className="btn secondary">View programs</button>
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

        <section className="section-block split-grid" id="admissions">
          <article className="panel-card highlight">
            <div className="panel-title">
              <h2>Admissions snapshot</h2>
              <span>Open</span>
            </div>
            <p>Application is open for the upcoming academic term. Review requirements and submit your enrollment forms online.</p>
            <button className="btn outline">Start application</button>
          </article>

          <article className="panel-card">
            <div className="panel-title">
              <h2>Scholarships</h2>
              <span>Available</span>
            </div>
            <p>Scholarship opportunities are available for qualified incoming and continuing students.</p>
            <div className="mini-metrics">
              <div>
                <strong>62</strong>
                <span>Academic awards</span>
              </div>
              <div>
                <strong>34</strong>
                <span>Financial grants</span>
              </div>
            </div>
          </article>
        </section>

        <section className="section-block" id="programs">
          <div className="section-header">
            <div>
              <h2>Explore programs</h2>
              <p>Browse our flagship academic offerings and choose the path that fits your goals.</p>
            </div>
            <a href="#" className="link-text">All programs</a>
          </div>

          <div className="program-grid">
            {programs.map((program) => (
              <article key={program.name} className="program-card">
                <h3>{program.name}</h3>
                <p>{program.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block" id="updates">
          <div className="section-header">
            <div>
              <h2>Latest updates</h2>
              <p>Stay informed with the newest news and announcements from CIT University.</p>
            </div>
            <a href="#" className="link-text">More news</a>
          </div>

          <div className="updates-grid">
            {updates.map((item) => (
              <article key={item.title} className="update-card">
                <h3>{item.title}</h3>
                <p>{item.date}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block support-block" id="support">
          <div className="section-header">
            <div>
              <h2>Student support</h2>
              <p>Academic advising, technical help, and campus services for every student.</p>
            </div>
          </div>

          <div className="support-grid">
            <article className="support-card">
              <h3>Advising</h3>
              <p>Book sessions with your academic advisor.</p>
            </article>
            <article className="support-card">
              <h3>IT help</h3>
              <p>Get fast support for student systems and logins.</p>
            </article>
            <article className="support-card">
              <h3>Campus services</h3>
              <p>Find resources for housing, wellness, and events.</p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
