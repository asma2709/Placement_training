import { Link } from 'react-router-dom'

function Homepage() {
  return (
    <main className="page home-page">
      <section className="welcome-panel">
        <p className="eyebrow">WELCOME TO LEARNLY</p>
        <h1>Learn something new,<br />one step at a time.</h1>
        <p className="page-lead">
          Find simple courses and build skills at your own pace.
        </p>
        <Link className="primary-button" to="/courses">Browse courses</Link>
      </section>

      <section className="home-features">
        <div className="section-title">
          <p className="eyebrow">A SIMPLE WAY TO LEARN</p>
          <h2>Start where you are</h2>
        </div>
        <div className="feature-grid">
          <article className="content-card">
            <span className="card-number">01</span>
            <h3>Choose a course</h3>
            <p>Pick a subject that interests you.</p>
          </article>
          <article className="content-card">
            <span className="card-number">02</span>
            <h3>Learn at your pace</h3>
            <p>Take one lesson at a time.</p>
          </article>
          <article className="content-card">
            <span className="card-number">03</span>
            <h3>Keep growing</h3>
            <p>Use your new skills in everyday projects.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Homepage
