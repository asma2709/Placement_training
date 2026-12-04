const courses = [
  {
    category: "Development",
    title: "Full Stack Web Development",
    detail: "12 weeks • Beginner",
    accent: "purple",
  },
  {
    category: "Data Science",
    title: "AI and Machine Learning",
    detail: "16 weeks • Intermediate",
    accent: "blue",
  },
  {
    category: "Design",
    title: "UI/UX Design Fundamentals",
    detail: "8 weeks • Beginner",
    accent: "orange",
  },
];

function Course() {
  return (
    <section className="courses-section" id="courses">
      <div className="courses-heading">
        <div className="section-heading">
          <p className="eyebrow">Popular courses</p>
          <h2>Find your next skill</h2>
        </div>
        <a className="view-all" href="#courses">View all courses <span>→</span></a>
      </div>

      <div className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.title}>
            <div className={`course-cover ${course.accent}`}>
              <span>{course.category}</span>
            </div>
            <div className="course-body">
              <small>{course.detail}</small>
              <h3>{course.title}</h3>
              <a href="#contact" aria-label={`View ${course.title}`}>View course <span>→</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Course;