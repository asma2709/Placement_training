function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">Why choose us</p>
        <h2>Learn from experts, grow with purpose</h2>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <span className="feature-number">01</span>
          <h3>Expert Mentors</h3>
          <p>Learn directly from experienced professionals and industry experts.</p>
        </article>
        <article className="feature-card">
          <span className="feature-number">02</span>
          <h3>Practical Learning</h3>
          <p>Build real projects and gain the skills employers look for.</p>
        </article>
        <article className="feature-card">
          <span className="feature-number">03</span>
          <h3>Career Support</h3>
          <p>Get guidance on interviews, resumes, and professional growth.</p>
        </article>
      </div>
    </section>
  );
}

export default About;