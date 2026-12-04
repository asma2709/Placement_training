function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-brand">
        <a className="brand" href="#home">
          <span className="brand-mark">S</span>
          <span>SkillUp</span>
        </a>
        <p>Practical education for ambitious people.</p>
      </div>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="mailto:hello@skillup.com">Contact</a>
      </div>

      <p className="copyright">© 2026 SkillUp. All rights reserved.</p>
    </footer>
  );
}

export default Footer;