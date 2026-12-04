function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="eyebrow">Build skills. Shape your future.</p>
        <h1>
          Learn today.<br />
          <span>Lead tomorrow.</span>
        </h1>
        <p className="hero-description">
          Practical, mentor-led courses designed to help you build job-ready
          skills and grow with confidence.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#courses">Browse Courses</a>
          <a className="secondary-button" href="#about">About us</a>
        </div>

        <div className="hero-stats">
          <div><strong>12k+</strong><span>Students</span></div>
          <div><strong>40+</strong><span>Courses</span></div>
          <div><strong>95%</strong><span>Success Rate</span></div>
        </div>
      </div>

      <div className="hero-visual" aria-label="Online learning illustration">
        <div className="visual-glow"></div>
        <div className="learning-card main-card">
          <div className="card-top">
            <span className="card-icon">&lt;/&gt;</span>
            <div>
              <small>Current course</small>
              <strong>Web Development</strong>
            </div>
          </div>
          <div className="progress-label">
            <span>Course progress</span>
            <strong>68%</strong>
          </div>
          <div className="progress-track"><div></div></div>
        </div>

        <div className="learning-card certificate-card">
          <span className="certificate-icon">✓</span>
          <div>
            <strong>Certificate earned</strong>
            <small>Python Fundamentals</small>
          </div>
        </div>

        <div className="learning-card rating-card">
          <strong>4.9</strong>
          <span>★★★★★</span>
          <small>Student rating</small>
        </div>
      </div>
    </section>
  );
}

export default Hero;