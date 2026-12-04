function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="brand" href="#home" aria-label="SkillUp home">
        <span className="brand-mark">S</span>
        <span>SkillUp</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#courses">Courses</a>
        <a href="#contact">Contact</a>
      </div>

      <a className="nav-button" href="#courses">Explore Courses</a>
    </nav>
  );
}

export default Navbar;